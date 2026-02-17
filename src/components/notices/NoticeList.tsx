import React from 'react';
import { NoticeCard } from './NoticeCard';
import type { Notice } from '../../types/notice';

interface NoticeListProps {
  notices: Notice[];
  total: number;
}

export const NoticeList: React.FC<NoticeListProps> = ({ notices, total }) => {
  if (notices.length === 0) {
    return (
      <div className="text-center py-12">
        <svg
          className="w-16 h-16 text-gray-400 mx-auto mb-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
        <p className="text-gray-500 text-lg">No notices found matching your criteria.</p>
        <p className="text-gray-400 mt-2">Try adjusting your search filters.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-4">
        <p className="text-gray-600">
          Showing <strong>{notices.length}</strong> of <strong>{total.toLocaleString()}</strong> results
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {notices.map((notice) => (
          <NoticeCard key={notice.id} notice={notice} />
        ))}
      </div>
    </div>
  );
};
