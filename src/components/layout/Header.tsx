import React from 'react';
import { Link } from 'react-router-dom';

export const Header: React.FC = () => {
  return (
    <header className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
            <svg
              className="w-8 h-8"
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
            <div>
              <h1 className="text-2xl font-bold">TED Notices</h1>
              <p className="text-xs text-blue-100">European Public Procurement</p>
            </div>
          </Link>

          <nav className="flex gap-4">
            <Link
              to="/"
              className="hover:text-blue-100 transition-colors"
            >
              Home
            </Link>
            <Link
              to="/search"
              className="hover:text-blue-100 transition-colors"
            >
              Search
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};
