import axios, { AxiosError, type AxiosRequestConfig, type InternalAxiosRequestConfig } from 'axios';
import type { ApiResult, Paginated, PageMeta } from '@/types';

const TOKEN_KEY = 'medicare.accessToken';
export const SESSION_EXPIRED_EVENT = 'medicare:session-expired';

type ErrorBody = {
  message?: string;
  code?: string;
  status?: number;
  errors?: { field: string; message: string }[];
};

type Envelope<T> = { success: boolean; message?: string; data: T; meta?: PageMeta };
type RetriableConfig = InternalAxiosRequestConfig & { retried?: boolean };
type Params = Record<string, string | number | boolean | undefined | null>;

export class ApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly fieldErrors: Record<string, string>;

  constructor(status: number, code: string, message: string, fieldErrors: Record<string, string> = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.fieldErrors = fieldErrors;
  }
}

export const tokenStore = {
  get: () => localStorage.getItem(TOKEN_KEY),
  set: (token: string) => localStorage.setItem(TOKEN_KEY, token),
  clear: () => localStorage.removeItem(TOKEN_KEY),
};

const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? '/api/v1',
  withCredentials: true,
  timeout: 20_000,
});

const cleanParams = (params?: Params) =>
  params
    ? Object.fromEntries(Object.entries(params).filter(([, value]) => value !== undefined && value !== null && value !== ''))
    : undefined;

const readBody = async (data: unknown): Promise<ErrorBody> => {
  if (data instanceof Blob) {
    try {
      return JSON.parse(await data.text()) as ErrorBody;
    } catch {
      return {};
    }
  }
  return (data as ErrorBody) ?? {};
};

const toApiError = async (error: unknown) => {
  if (error instanceof ApiError) return error;
  if (!(error instanceof AxiosError)) return new ApiError(0, 'UNKNOWN', 'Something went wrong. Please try again.');
  if (!error.response) {
    const timedOut = error.code === 'ECONNABORTED';
    return new ApiError(
      0,
      'NETWORK_ERROR',
      timedOut ? 'The server took too long to respond. Please try again.' : 'Unable to reach the server. Check your connection and try again.',
    );
  }
  const body = await readBody(error.response.data);
  const fieldErrors = Object.fromEntries((body.errors ?? []).map((entry) => [entry.field, entry.message]));
  return new ApiError(
    error.response.status,
    body.code ?? 'ERROR',
    body.message ?? 'Something went wrong. Please try again.',
    fieldErrors,
  );
};

let refreshing: Promise<string> | null = null;

const refreshAccessToken = () => {
  refreshing ??= axios
    .post<Envelope<{ accessToken: string }>>(`${client.defaults.baseURL}/auth/refresh`, undefined, { withCredentials: true })
    .then((response) => {
      tokenStore.set(response.data.data.accessToken);
      return response.data.data.accessToken;
    })
    .finally(() => {
      refreshing = null;
    });
  return refreshing;
};

client.interceptors.request.use((config) => {
  const token = tokenStore.get();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

client.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const config = error.config as RetriableConfig | undefined;
    const isAuthCall = config?.url?.startsWith('/auth/login') || config?.url?.startsWith('/auth/register');
    const canRefresh = error.response?.status === 401 && config && !config.retried && !isAuthCall && tokenStore.get();

    if (canRefresh) {
      config.retried = true;
      try {
        const token = await refreshAccessToken();
        config.headers.Authorization = `Bearer ${token}`;
        return client(config);
      } catch {
        tokenStore.clear();
        window.dispatchEvent(new Event(SESSION_EXPIRED_EVENT));
      }
    }
    throw await toApiError(error);
  },
);

const filenameFrom = (header: string | undefined, fallback: string) => header?.match(/filename="?([^";]+)"?/)?.[1] ?? fallback;

export const http = {
  get: async <T>(url: string, params?: Params) => (await client.get<Envelope<T>>(url, { params: cleanParams(params) })).data.data,

  list: async <T>(url: string, params?: Params): Promise<Paginated<T>> => {
    const { data } = await client.get<Envelope<T[]>>(url, { params: cleanParams(params) });
    return { items: data.data, meta: data.meta as PageMeta };
  },

  send: async <T>(method: 'post' | 'put' | 'patch' | 'delete', url: string, body?: unknown, config?: AxiosRequestConfig): Promise<ApiResult<T>> => {
    const { data } = await client.request<Envelope<T>>({ method, url, data: body, ...config });
    return { data: data.data, message: data.message };
  },

  download: async (url: string, fallbackName: string, params?: Params) => {
    const response = await client.get<Blob>(url, { params: cleanParams(params), responseType: 'blob' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(response.data);
    link.download = filenameFrom(response.headers['content-disposition'], fallbackName);
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 1_000);
  },
};
