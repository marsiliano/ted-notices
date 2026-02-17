import { useQuery } from '@tanstack/react-query';
import { searchNotices } from '../api/notices';
import { buildQuery, type SearchFilters } from '../utils/query-builder';
import { DEFAULT_FIELDS, DEFAULT_PAGE_SIZE } from '../utils/constants';
import { transformNotices, type Notice } from '../types/notice';

export interface UseNoticeSearchParams extends SearchFilters {
  page?: number;
  limit?: number;
}

export interface NoticeSearchResult {
  notices: Notice[];
  total: number;
  isLoading: boolean;
  isError: boolean;
  error: any;
  refetch: () => void;
}

/**
 * Hook to search for notices using React Query
 */
export function useNoticeSearch(params: UseNoticeSearchParams): NoticeSearchResult {
  const {
    page = 1,
    limit = DEFAULT_PAGE_SIZE,
    ...filters
  } = params;

  const query = buildQuery(filters);

  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ['notices', query, page, limit],
    queryFn: async () => {
      const response = await searchNotices({
        query,
        fields: DEFAULT_FIELDS,
        page,
        limit,
        paginationMode: 'PAGE_NUMBER',
      });

      return {
        notices: transformNotices(response.notices),
        total: response.total,
      };
    },
    enabled: query.length > 0, // Only run query if there's a valid query string
  });

  return {
    notices: data?.notices || [],
    total: data?.total || 0,
    isLoading,
    isError,
    error,
    refetch,
  };
}
