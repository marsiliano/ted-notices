import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { Button } from '../components/common/Button';
import { Loading } from '../components/common/Loading';
import { Card } from '../components/common/Card';
import { useNoticeDetail } from '../hooks/useNoticeDetail';

export const NoticeDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { notice, isLoading, isError, error } = useNoticeDetail(id || '');

  const formatDate = (dateString: string) => {
    try {
      return format(new Date(dateString), 'PPP');
    } catch {
      return dateString;
    }
  };

  if (isLoading) {
    return <Loading text="Loading notice details..." />;
  }

  if (isError) {
    return (
      <div>
        <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
          ← Back to Results
        </Button>
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-red-800">
          <h3 className="font-bold text-xl mb-2">Error Loading Notice</h3>
          <p>{error?.message || 'An error occurred while loading the notice.'}</p>
        </div>
      </div>
    );
  }

  if (!notice) {
    return (
      <div>
        <Button variant="outline" onClick={() => navigate(-1)} className="mb-4">
          ← Back to Results
        </Button>
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">Notice not found.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <Button variant="outline" onClick={() => navigate(-1)} className="mb-6">
        ← Back to Results
      </Button>

      <Card className="mb-6">
        <div className="flex justify-between items-start mb-4">
          <h1 className="text-3xl font-bold text-gray-900 flex-1 mr-4">
            {notice.title}
          </h1>
          <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium whitespace-nowrap">
            {notice.noticeType}
          </span>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-6">
          <div>
            <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">
              Notice ID
            </h3>
            <p className="text-gray-900 font-mono text-sm">{notice.id}</p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">
              Publication Date
            </h3>
            <p className="text-gray-900">{formatDate(notice.publicationDate)}</p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">
              Contracting Authority
            </h3>
            <p className="text-gray-900">{notice.contractingAuthority}</p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">
              Place of Performance
            </h3>
            <p className="text-gray-900">{notice.placeOfPerformance}</p>
          </div>

          {notice.documentSentDate && (
            <div>
              <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">
                Document Sent Date
              </h3>
              <p className="text-gray-900">{formatDate(notice.documentSentDate)}</p>
            </div>
          )}

          {notice.cpvCodes && notice.cpvCodes.length > 0 && (
            <div className="md:col-span-2">
              <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">
                CPV Codes
              </h3>
              <div className="flex flex-wrap gap-2">
                {notice.cpvCodes.map((code, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-mono"
                  >
                    {code}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </Card>

      {notice.rawData && (
        <Card>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Additional Information</h2>
          <div className="bg-gray-50 rounded-lg p-4 max-h-96 overflow-auto">
            <pre className="text-xs text-gray-700 whitespace-pre-wrap">
              {JSON.stringify(notice.rawData, null, 2)}
            </pre>
          </div>
        </Card>
      )}

      <div className="mt-6 flex gap-4">
        <a
          href={`https://ted.europa.eu/udl?uri=TED:NOTICE:${notice.id}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block"
        >
          <Button>
            View on TED Europa →
          </Button>
        </a>
      </div>
    </div>
  );
};
