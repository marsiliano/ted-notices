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
 * Format date from YYYY-MM-DD to YYYYMMDD for TED API
 */
function formatDateForAPI(dateString: string): string {
  // Remove dashes from date string
  return dateString.replace(/-/g, '');
}

/**
 * Builds a TED API query string from filter parameters
 *
 * TED API Query Syntax:
 * - Field operators: = (equals), ~ (contains), >= (greater/equal), <= (less/equal)
 * - Boolean operators: and, or, not
 * - Grouping: use parentheses ()
 */
export function buildQuery(filters: SearchFilters): string {
  const queryParts: string[] = [];

  // Free text search (searches in title field using ~ operator for "contains")
  // Split multi-word queries and search for each word separately
  if (filters.searchText && filters.searchText.trim()) {
    const words = filters.searchText.trim().split(/\s+/);
    const titleQueries = words.map(word => `TI~${word}`).join(' and ');
    queryParts.push(words.length > 1 ? `(${titleQueries})` : titleQueries);
  }

  // Notice types filter - TY field uses numeric codes (e.g., "1", "9")
  if (filters.noticeTypes && filters.noticeTypes.length > 0) {
    const typeQueries = filters.noticeTypes.map(t => `TY=${t}`).join(' or ');
    queryParts.push(`(${typeQueries})`);
  }

  // Country filter - uses buyer-country field with ISO 3166-1 alpha-3 codes
  if (filters.countries && filters.countries.length > 0) {
    const countryQueries = filters.countries.map(c => `buyer-country=${c}`).join(' or ');
    queryParts.push(`(${countryQueries})`);
  }

  // Date range filter (Publication Date) - format as YYYYMMDD
  if (filters.dateFrom) {
    queryParts.push(`PD>=${formatDateForAPI(filters.dateFrom)}`);
  }
  if (filters.dateTo) {
    queryParts.push(`PD<=${formatDateForAPI(filters.dateTo)}`);
  }

  // CPV code filter (Common Procurement Vocabulary)
  if (filters.cpvCode && filters.cpvCode.trim()) {
    queryParts.push(`PC~${filters.cpvCode.trim()}`);
  }

  // Join all parts with AND
  // If no filters, return empty string (no search will be performed)
  if (queryParts.length === 0) {
    return '';
  }

  return queryParts.join(' and ');
}

/**
 * Helper to build notice type filter
 */
export function buildNoticeTypeFilter(types: string[]): string {
  if (types.length === 0) return '';
  const typeQueries = types.map(t => `TY=${t}`).join(' or ');
  return `(${typeQueries})`;
}

/**
 * Helper to build date range filter
 */
export function buildDateRangeFilter(from?: string, to?: string): string {
  const parts: string[] = [];
  if (from) parts.push(`PD>=${formatDateForAPI(from)}`);
  if (to) parts.push(`PD<=${formatDateForAPI(to)}`);
  return parts.join(' and ');
}

/**
 * Helper to build country filter
 */
export function buildCountryFilter(countries: string[]): string {
  if (countries.length === 0) return '';
  const countryQueries = countries.map(c => `buyer-country=${c}`).join(' or ');
  return `(${countryQueries})`;
}
