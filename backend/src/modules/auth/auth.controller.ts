import type { Response } from 'express';
import { env } from '../../config/env';
import { API_PREFIX, REFRESH_COOKIE_NAME } from '../../constants';
import { handle } from '../../http/handle';
import { loginSchema, registerSchema } from './auth.schema';
import * as service from './auth.service';

type Session = Awaited<ReturnType<typeof service.login>>;

const cookieOptions = {
  httpOnly: true,
  sameSite: 'lax' as const,
  secure: env.isProduction,
  path: `${API_PREFIX}/auth`,
};

const sendSession = (res: Response, session: Session) => {
  res.cookie(REFRESH_COOKIE_NAME, session.refreshToken, { ...cookieOptions, expires: session.refreshExpiresAt });
  return { accessToken: session.accessToken, user: session.user };
};

export const register = handle({ body: registerSchema }, async ({ body, res }) => ({
  status: 201,
  message: 'Account created successfully',
  data: sendSession(res, await service.register(body)),
}));

export const login = handle({ body: loginSchema }, async ({ body, res }) => ({
  message: 'Signed in successfully',
  data: sendSession(res, await service.login(body)),
}));

export const refresh = handle({}, async ({ req, res }) => ({
  data: sendSession(res, await service.refresh(req.cookies?.[REFRESH_COOKIE_NAME])),
}));

export const logout = handle({}, async ({ req, res }) => {
  await service.logout(req.cookies?.[REFRESH_COOKIE_NAME]);
  res.clearCookie(REFRESH_COOKIE_NAME, cookieOptions);
  return { message: 'Signed out successfully' };
});

export const me = handle({}, async ({ user }) => ({ data: user }));
