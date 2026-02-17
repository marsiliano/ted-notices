// TED API Request and Response Types

export interface SearchNoticesRequest {
  query: string;
  fields: string[];
  page?: number;
  limit?: number;
  paginationMode?: 'PAGE_NUMBER' | 'ITERATION';
}

export interface SearchNoticesResponse {
  total: number;
  notices: RawNotice[];
  nextToken?: string;
}

// Raw notice structure from TED API
export interface RawNotice {
  ND?: string;         // Notice Document ID
  TI?: string;         // Title
  PD?: string;         // Publication Date
  TY?: string;         // Notice Type
  'AA-NAME'?: string;  // Contracting Authority Name
  'RP-COU'?: string;   // Place of Performance - Country
  PC?: string[];       // CPV Codes
  DS?: string;         // Document Sent Date
  [key: string]: any;  // Allow other fields
}

// Error response from API
export interface ApiError {
  message: string;
  status?: number;
  code?: string;
}
