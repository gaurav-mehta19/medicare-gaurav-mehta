import { useCallback, useState } from 'react';
import { useDebounce } from './useDebounce';

export const useListState = <F extends Record<string, unknown>>(initialFilters: F) => {
  const [page, setPage] = useState(1);
  const [search, setSearchValue] = useState('');
  const [filters, setFilters] = useState<F>(initialFilters);
  const debouncedSearch = useDebounce(search.trim());

  const setSearch = useCallback((value: string) => {
    setSearchValue(value);
    setPage(1);
  }, []);

  const setFilter = useCallback(<K extends keyof F>(key: K, value: F[K]) => {
    setFilters((current) => ({ ...current, [key]: value }));
    setPage(1);
  }, []);

  const reset = useCallback(() => {
    setFilters(initialFilters);
    setSearchValue('');
    setPage(1);
  }, [initialFilters]);

  return { page, setPage, search, setSearch, filters, setFilter, reset, params: { ...filters, page, search: debouncedSearch } };
};
