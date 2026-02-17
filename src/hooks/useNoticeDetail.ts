import { useQuery } from '@tanstack/react-query';
import { getNoticeById } from '../api/notices';
import { transformNotice, type Notice } from '../types/notice';

export interface NoticeDetailResult {
  notice: Notice | null;
  isLoading: boolean;
  isError: boolean;
  error: any;
}

/**
 * Hook to fetch a single notice by ID
 */
export function useNoticeDetail(noticeId: string): NoticeDetailResult {
  const {
    data,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['notice', noticeId],
    queryFn: async () => {
      const rawNotice = await getNoticeById(noticeId);
      return transformNotice(rawNotice);
    },
    enabled: !!noticeId,
  });

  return {
    notice: data || null,
    isLoading,
    isError,
    error,
  };
}
