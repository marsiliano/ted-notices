// TED API Constants

// Use proxy in development to avoid CORS issues
export const TED_API_BASE_URL = import.meta.env.DEV
  ? '/api'  // Use Vite proxy in development
  : (import.meta.env.VITE_TED_API_BASE_URL || 'https://api.ted.europa.eu');
export const TED_API_VERSION = import.meta.env.VITE_TED_API_VERSION || 'v3';

// Default fields to request from TED API
// Based on supported fields from TED API v3
export const DEFAULT_FIELDS = [
  'ND',                    // Notice Document (ID)
  'TI',                    // Title
  'PD',                    // Publication Date
  'TY',                    // Notice Type
  'buyer-name',            // Contracting Authority Name
  'organisation-name-buyer', // Organization name
  'place-of-performance-country-lot', // Country
  'classification-cpv',    // CPV Classification
  'DS',                    // Document Sent Date
];

// Notice types - TED API uses numeric codes for TY field
// Note: These are the most common types found in TED API v3
export const NOTICE_TYPES = [
  { value: '1', label: 'Contract Notice' },
  { value: '9', label: 'Contract Award Notice' },
];

// EU Countries (ISO 3166-1 alpha-3 codes)
export const EU_COUNTRIES = [
  { code: 'AUT', name: 'Austria' },
  { code: 'BEL', name: 'Belgium' },
  { code: 'BGR', name: 'Bulgaria' },
  { code: 'HRV', name: 'Croatia' },
  { code: 'CYP', name: 'Cyprus' },
  { code: 'CZE', name: 'Czech Republic' },
  { code: 'DNK', name: 'Denmark' },
  { code: 'EST', name: 'Estonia' },
  { code: 'FIN', name: 'Finland' },
  { code: 'FRA', name: 'France' },
  { code: 'DEU', name: 'Germany' },
  { code: 'GRC', name: 'Greece' },
  { code: 'HUN', name: 'Hungary' },
  { code: 'IRL', name: 'Ireland' },
  { code: 'ITA', name: 'Italy' },
  { code: 'LVA', name: 'Latvia' },
  { code: 'LTU', name: 'Lithuania' },
  { code: 'LUX', name: 'Luxembourg' },
  { code: 'MLT', name: 'Malta' },
  { code: 'NLD', name: 'Netherlands' },
  { code: 'POL', name: 'Poland' },
  { code: 'PRT', name: 'Portugal' },
  { code: 'ROU', name: 'Romania' },
  { code: 'SVK', name: 'Slovakia' },
  { code: 'SVN', name: 'Slovenia' },
  { code: 'ESP', name: 'Spain' },
  { code: 'SWE', name: 'Sweden' },
];

// Pagination defaults
export const DEFAULT_PAGE_SIZE = 20;
export const MAX_PAGE_SIZE = 250;
export const MAX_RESULTS = 15000;
