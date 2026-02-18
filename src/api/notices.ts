import { apiClient } from './client';
import type { SearchNoticesRequest, SearchNoticesResponse, TedApiResponse } from './types';
import { TED_API_VERSION, DEFAULT_FIELDS } from '../utils/constants';

/**
 * Search for notices using TED API
 */
export async function searchNotices(
  params: SearchNoticesRequest
): Promise<SearchNoticesResponse> {
  const requestBody = {
    query: params.query || '*',
    fields: params.fields || DEFAULT_FIELDS,
    page: params.page || 1,
    limit: params.limit || 20,
    paginationMode: params.paginationMode || 'PAGE_NUMBER',
  };

  const response = await apiClient.post<TedApiResponse>(
    `/${TED_API_VERSION}/notices/search`,
    requestBody
  );

  return {
    total: response.data.totalNoticeCount || 0,
    notices: response.data.notices || [],
    nextToken: response.data.iterationNextToken,
  };
}

/**
 * Get a specific notice by ID
 * Note: This uses the search endpoint with an ID filter
 */
export async function getNoticeById(noticeId: string): Promise<any> {
  const response = await searchNotices({
    query: `ND=${noticeId}`,
    fields: DEFAULT_FIELDS,
    limit: 1,
  });

  if (response.notices.length === 0) {
    throw {
      message: 'Notice not found',
      status: 404,
      code: 'NOT_FOUND',
    };
  }

  return response.notices[0];
}
