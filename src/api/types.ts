// TED API Request and Response Types

export interface SearchNoticesRequest {
  query: string;
  fields: string[];
  page?: number;
  limit?: number;
  paginationMode?: 'PAGE_NUMBER' | 'ITERATION';
}

export interface SearchNoticesResponse {
  total: number;  // Normalized from totalNoticeCount
  notices: RawNotice[];
  nextToken?: string;
}

// Raw API response structure
export interface TedApiResponse {
  totalNoticeCount: number;
  iterationNextToken?: string;
  timedOut: boolean;
  notices: RawNotice[];
}

// Raw notice structure from TED API
export interface RawNotice {
  ND?: string;                    // Notice Document ID
  TI?: string | Record<string, string>; // Title (can be string or object with language codes)
  PD?: string;                    // Publication Date
  TY?: string;                    // Notice Type
  'buyer-name'?: string;          // Buyer/Contracting Authority Name
  'organisation-name-buyer'?: string; // Organization name
  'place-of-performance-country-lot'?: string; // Place of Performance - Country
  'place-of-performance-country-part'?: string; // Place of Performance - Country (part level)
  'classification-cpv'?: string[]; // CPV Classification Codes
  DS?: string;                    // Document Sent Date
  [key: string]: any;             // Allow other fields
}

// Error response from API
export interface ApiError {
  message: string;
  status?: number;
  code?: string;
}
