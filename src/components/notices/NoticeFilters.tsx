import React from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '../common/Button';
import { NOTICE_TYPES, EU_COUNTRIES } from '../../utils/constants';
import type { SearchFilters } from '../../utils/query-builder';

interface NoticeFiltersProps {
  onApplyFilters: (filters: SearchFilters) => void;
  initialFilters?: SearchFilters;
}

export const NoticeFilters: React.FC<NoticeFiltersProps> = ({
  onApplyFilters,
  initialFilters = {},
}) => {
  const { register, handleSubmit, reset } = useForm<SearchFilters>({
    defaultValues: initialFilters,
  });

  const onSubmit = (data: SearchFilters) => {
    // Clean up empty arrays
    const cleanedData: SearchFilters = {
      ...data,
      noticeTypes: data.noticeTypes?.filter(Boolean) || [],
      countries: data.countries?.filter(Boolean) || [],
    };
    onApplyFilters(cleanedData);
  };

  const handleReset = () => {
    reset({
      noticeTypes: [],
      countries: [],
      dateFrom: '',
      dateTo: '',
      cpvCode: '',
    });
    onApplyFilters({});
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Advanced Filters</h3>

      <div className="grid md:grid-cols-2 gap-4">
        {/* Notice Types */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Notice Type
          </label>
          <select
            multiple
            {...register('noticeTypes')}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 h-32"
          >
            {NOTICE_TYPES.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
          <p className="text-xs text-gray-500 mt-1">Hold Ctrl/Cmd to select multiple</p>
        </div>

        {/* Countries */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Country
          </label>
          <select
            multiple
            {...register('countries')}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 h-32"
          >
            {EU_COUNTRIES.map((country) => (
              <option key={country.code} value={country.code}>
                {country.name}
              </option>
            ))}
          </select>
          <p className="text-xs text-gray-500 mt-1">Hold Ctrl/Cmd to select multiple</p>
        </div>

        {/* Date From */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Publication Date From
          </label>
          <input
            type="date"
            {...register('dateFrom')}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Date To */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Publication Date To
          </label>
          <input
            type="date"
            {...register('dateTo')}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* CPV Code */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            CPV Code (Common Procurement Vocabulary)
          </label>
          <input
            type="text"
            {...register('cpvCode')}
            placeholder="e.g., 45000000 for construction works"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <p className="text-xs text-gray-500 mt-1">
            Enter a CPV code to filter by procurement category
          </p>
        </div>
      </div>

      <div className="flex gap-2 mt-6">
        <Button type="submit" className="flex-1">
          Apply Filters
        </Button>
        <Button type="button" variant="outline" onClick={handleReset}>
          Reset
        </Button>
      </div>
    </form>
  );
};
