import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SearchBar } from '../components/notices/SearchBar';
import { NoticeFilters } from '../components/notices/NoticeFilters';
import { NoticeList } from '../components/notices/NoticeList';
import { Pagination } from '../components/common/Pagination';
import { useNoticeSearch } from '../hooks/useNoticeSearch';
import type { SearchFilters } from '../utils/query-builder';
import { Loading } from '../components/common/Loading';
import { DEFAULT_PAGE_SIZE } from '../utils/constants';

export const SearchPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);

  // Initialize filters from URL params
  const [filters, setFilters] = useState<SearchFilters>(() => {
    const searchText = searchParams.get('q') || '';
    const noticeTypes = searchParams.getAll('type');
    const countries = searchParams.getAll('country');
    const dateFrom = searchParams.get('from') || '';
    const dateTo = searchParams.get('to') || '';
    const cpvCode = searchParams.get('cpv') || '';

    return {
      searchText,
      noticeTypes: noticeTypes.length > 0 ? noticeTypes : undefined,
      countries: countries.length > 0 ? countries : undefined,
      dateFrom: dateFrom || undefined,
      dateTo: dateTo || undefined,
      cpvCode: cpvCode || undefined,
    };
  });

  const [page, setPage] = useState(() => {
    const pageParam = searchParams.get('page');
    return pageParam ? parseInt(pageParam, 10) : 1;
  });

  // Sync filters to URL params
  useEffect(() => {
    const params = new URLSearchParams();

    if (filters.searchText) params.set('q', filters.searchText);
    if (filters.noticeTypes) {
      filters.noticeTypes.forEach(type => params.append('type', type));
    }
    if (filters.countries) {
      filters.countries.forEach(country => params.append('country', country));
    }
    if (filters.dateFrom) params.set('from', filters.dateFrom);
    if (filters.dateTo) params.set('to', filters.dateTo);
    if (filters.cpvCode) params.set('cpv', filters.cpvCode);
    if (page > 1) params.set('page', page.toString());

    setSearchParams(params, { replace: true });
  }, [filters, page, setSearchParams]);

  const { notices, total, isLoading, isError, error } = useNoticeSearch({
    ...filters,
    page,
  });

  const handleSearch = (searchText: string) => {
    setFilters(prev => ({ ...prev, searchText }));
    setPage(1);
  };

  const handleApplyFilters = (newFilters: SearchFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
    setPage(1);
  };

  const hasActiveSearch = filters.searchText ||
    (filters.noticeTypes && filters.noticeTypes.length > 0) ||
    (filters.countries && filters.countries.length > 0) ||
    filters.dateFrom || filters.dateTo || filters.cpvCode;

  // Debug: log filter state
  console.log('Filters:', filters);
  console.log('Has active search:', hasActiveSearch);
  console.log('Results:', { total, noticesCount: notices.length, isLoading, isError });

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">
        Search Procurement Notices
      </h1>

      <div className="space-y-4 mb-8">
        <SearchBar onSearch={handleSearch} initialValue={filters.searchText} />

        <div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="text-blue-600 hover:text-blue-700 font-medium flex items-center gap-2"
          >
            {showFilters ? '▼' : '▶'} Advanced Filters
          </button>
        </div>

        {showFilters && (
          <NoticeFilters
            onApplyFilters={handleApplyFilters}
            initialFilters={filters}
          />
        )}
      </div>

      {isLoading && <Loading text="Searching notices..." />}

      {isError && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-800">
          <h3 className="font-bold mb-2">Error</h3>
          <p>{error?.message || 'An error occurred while searching.'}</p>
        </div>
      )}

      {!isLoading && !isError && hasActiveSearch && (
        <div>
          <NoticeList notices={notices} total={total} />

          {notices.length > 0 && (
            <Pagination
              currentPage={page}
              totalResults={total}
              pageSize={DEFAULT_PAGE_SIZE}
              onPageChange={setPage}
            />
          )}
        </div>
      )}

      {!hasActiveSearch && !isLoading && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">Enter a search term or apply filters to find notices.</p>
        </div>
      )}
    </div>
  );
};
