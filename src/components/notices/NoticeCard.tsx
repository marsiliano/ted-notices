import React from 'react';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { Card } from '../common/Card';
import type { Notice } from '../../types/notice';

interface NoticeCardProps {
  notice: Notice;
}

export const NoticeCard: React.FC<NoticeCardProps> = ({ notice }) => {
  const navigate = useNavigate();

  const formatDate = (dateString: string) => {
    try {
      return format(new Date(dateString), 'PPP');
    } catch {
      return dateString;
    }
  };

  const getNoticeTypeBadge = (type: string) => {
    const colorMap: Record<string, string> = {
      'cn-standard': 'bg-blue-100 text-blue-800',
      'pin-cfc-social': 'bg-green-100 text-green-800',
      'pin-cfc-standard': 'bg-green-100 text-green-800',
      'can-standard': 'bg-purple-100 text-purple-800',
      'can-social': 'bg-purple-100 text-purple-800',
      'veat': 'bg-yellow-100 text-yellow-800',
    };

    const colorClass = colorMap[type] || 'bg-gray-100 text-gray-800';

    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${colorClass}`}>
        {type}
      </span>
    );
  };

  return (
    <Card hover onClick={() => navigate(`/notice/${notice.id}`)}>
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-bold text-lg text-gray-900 flex-1 mr-4">
          {notice.title}
        </h3>
        {getNoticeTypeBadge(notice.noticeType)}
      </div>

      <div className="space-y-2 text-sm text-gray-600">
        <div className="flex items-center gap-2">
          <svg
            className="w-4 h-4 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
            />
          </svg>
          <span className="font-medium">{notice.contractingAuthority}</span>
        </div>

        <div className="flex items-center gap-2">
          <svg
            className="w-4 h-4 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
          <span>{notice.placeOfPerformance}</span>
        </div>

        <div className="flex items-center gap-2">
          <svg
            className="w-4 h-4 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          <span>Published: {formatDate(notice.publicationDate)}</span>
        </div>

        {notice.cpvCodes && notice.cpvCodes.length > 0 && (
          <div className="flex items-start gap-2 mt-2">
            <svg
              className="w-4 h-4 text-gray-400 mt-0.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
              />
            </svg>
            <span className="text-xs">
              CPV: {notice.cpvCodes.slice(0, 3).join(', ')}
              {notice.cpvCodes.length > 3 && ` +${notice.cpvCodes.length - 3} more`}
            </span>
          </div>
        )}
      </div>

      <div className="mt-4 text-xs text-blue-600 font-medium">
        View details →
      </div>
    </Card>
  );
};
