import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/common/Button';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-4xl mx-auto text-center">
      <h1 className="text-5xl font-bold text-gray-900 mb-6">
        Search European Public Procurement Notices
      </h1>
      <p className="text-xl text-gray-600 mb-8">
        Access thousands of tender notices from across the European Union.
        Find opportunities, track contracts, and stay informed about public procurement.
      </p>

      <Button
        size="lg"
        onClick={() => navigate('/search')}
        className="text-xl px-8 py-4"
      >
        Start Searching
      </Button>

      <div className="mt-16 grid md:grid-cols-3 gap-8 text-left">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="text-blue-600 mb-4">
            <svg
              className="w-12 h-12"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          <h3 className="text-xl font-bold mb-2">Advanced Search</h3>
          <p className="text-gray-600">
            Filter by notice type, country, date range, and CPV codes to find exactly what you need.
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="text-blue-600 mb-4">
            <svg
              className="w-12 h-12"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </div>
          <h3 className="text-xl font-bold mb-2">Comprehensive Data</h3>
          <p className="text-gray-600">
            Access detailed information from TED Europa's official procurement database.
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="text-blue-600 mb-4">
            <svg
              className="w-12 h-12"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
          </div>
          <h3 className="text-xl font-bold mb-2">Fast & Easy</h3>
          <p className="text-gray-600">
            Modern interface with instant results. No registration required.
          </p>
        </div>
      </div>
    </div>
  );
};
