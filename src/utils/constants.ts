// TED API Constants

export const TED_API_BASE_URL = import.meta.env.VITE_TED_API_BASE_URL || 'https://api.ted.europa.eu';
export const TED_API_VERSION = import.meta.env.VITE_TED_API_VERSION || 'v3';

// Default fields to request from TED API
export const DEFAULT_FIELDS = [
  'ND',        // Notice Document (ID)
  'TI',        // Title
  'PD',        // Publication Date
  'TY',        // Notice Type
  'AA-NAME',   // Contracting Authority Name
  'RP-COU',    // Place of Performance - Country
  'PC',        // CPV Codes
  'DS',        // Document Sent Date
];

// Notice types
export const NOTICE_TYPES = [
  { value: 'cn-standard', label: 'Contract Notice - Standard' },
  { value: 'pin-cfc-social', label: 'Prior Information Notice - Social' },
  { value: 'pin-cfc-standard', label: 'Prior Information Notice - Standard' },
  { value: 'can-standard', label: 'Contract Award Notice - Standard' },
  { value: 'can-social', label: 'Contract Award Notice - Social' },
  { value: 'veat', label: 'Voluntary Ex-Ante Transparency Notice' },
];

// EU Countries
export const EU_COUNTRIES = [
  { code: 'AT', name: 'Austria' },
  { code: 'BE', name: 'Belgium' },
  { code: 'BG', name: 'Bulgaria' },
  { code: 'HR', name: 'Croatia' },
  { code: 'CY', name: 'Cyprus' },
  { code: 'CZ', name: 'Czech Republic' },
  { code: 'DK', name: 'Denmark' },
  { code: 'EE', name: 'Estonia' },
  { code: 'FI', name: 'Finland' },
  { code: 'FR', name: 'France' },
  { code: 'DE', name: 'Germany' },
  { code: 'GR', name: 'Greece' },
  { code: 'HU', name: 'Hungary' },
  { code: 'IE', name: 'Ireland' },
  { code: 'IT', name: 'Italy' },
  { code: 'LV', name: 'Latvia' },
  { code: 'LT', name: 'Lithuania' },
  { code: 'LU', name: 'Luxembourg' },
  { code: 'MT', name: 'Malta' },
  { code: 'NL', name: 'Netherlands' },
  { code: 'PL', name: 'Poland' },
  { code: 'PT', name: 'Portugal' },
  { code: 'RO', name: 'Romania' },
  { code: 'SK', name: 'Slovakia' },
  { code: 'SI', name: 'Slovenia' },
  { code: 'ES', name: 'Spain' },
  { code: 'SE', name: 'Sweden' },
];

// Pagination defaults
export const DEFAULT_PAGE_SIZE = 20;
export const MAX_PAGE_SIZE = 250;
export const MAX_RESULTS = 15000;
