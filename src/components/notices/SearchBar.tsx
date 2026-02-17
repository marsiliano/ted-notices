import React, { useState } from 'react';
import { Button } from '../common/Button';

interface SearchBarProps {
  onSearch: (searchText: string) => void;
  initialValue?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({ onSearch, initialValue = '' }) => {
  const [searchText, setSearchText] = useState(initialValue);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchText);
  };

  const handleClear = () => {
    setSearchText('');
    onSearch('');
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="flex gap-2">
        <input
          type="text"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          placeholder="Search for procurement notices..."
          className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <Button type="submit" size="lg">
          Search
        </Button>
        {searchText && (
          <Button type="button" variant="outline" size="lg" onClick={handleClear}>
            Clear
          </Button>
        )}
      </div>
    </form>
  );
};
