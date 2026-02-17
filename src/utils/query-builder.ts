// TED Query Syntax Builder Utilities

export interface SearchFilters {
  searchText?: string;
  noticeTypes?: string[];
  countries?: string[];
  dateFrom?: string;
  dateTo?: string;
  cpvCode?: string;
}

/**
 * Builds a TED API query string from filter parameters
 */
export function buildQuery(filters: SearchFilters): string {
  const queryParts: string[] = [];

  // Free text search (searches across multiple fields)
  if (filters.searchText && filters.searchText.trim()) {
    queryParts.push(`(${filters.searchText.trim()})`);
  }

  // Notice types filter
  if (filters.noticeTypes && filters.noticeTypes.length > 0) {
    const types = filters.noticeTypes.map(t => `[${t}]`).join(' or ');
    queryParts.push(`notice-type=(${types})`);
  }

  // Country filter
  if (filters.countries && filters.countries.length > 0) {
    const countries = filters.countries.map(c => `[${c}]`).join(' or ');
    queryParts.push(`RP-COU=(${countries})`);
  }

  // Date range filter (Publication Date)
  if (filters.dateFrom) {
    queryParts.push(`PD>=[${filters.dateFrom}]`);
  }
  if (filters.dateTo) {
    queryParts.push(`PD<=[${filters.dateTo}]`);
  }

  // CPV code filter (Common Procurement Vocabulary)
  if (filters.cpvCode && filters.cpvCode.trim()) {
    queryParts.push(`PC=[${filters.cpvCode.trim()}*]`);
  }

  // Join all parts with AND
  return queryParts.length > 0 ? queryParts.join(' and ') : '*';
}

/**
 * Helper to build notice type filter
 */
export function buildNoticeTypeFilter(types: string[]): string {
  if (types.length === 0) return '';
  const typeStr = types.map(t => `[${t}]`).join(' or ');
  return `notice-type=(${typeStr})`;
}

/**
 * Helper to build date range filter
 */
export function buildDateRangeFilter(from?: string, to?: string): string {
  const parts: string[] = [];
  if (from) parts.push(`PD>=[${from}]`);
  if (to) parts.push(`PD<=[${to}]`);
  return parts.join(' and ');
}

/**
 * Helper to build country filter
 */
export function buildCountryFilter(countries: string[]): string {
  if (countries.length === 0) return '';
  const countryStr = countries.map(c => `[${c}]`).join(' or ');
  return `RP-COU=(${countryStr})`;
}
