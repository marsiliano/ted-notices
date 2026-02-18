// Domain types for Notice entity

import type { RawNotice } from '../api/types';

export interface Notice {
  id: string;
  title: string;
  publicationDate: string;
  noticeType: string;
  contractingAuthority: string;
  placeOfPerformance: string;
  cpvCodes?: string[];
  documentSentDate?: string;
  rawData?: RawNotice; // Keep raw data for detail view
}

/**
 * Helper to extract string from potentially multi-language field
 */
function extractString(value: any, fallback: string = ''): string {
  if (!value) return fallback;
  if (typeof value === 'string') return value;
  if (typeof value === 'object' && value !== null) {
    // Try English first, then any available language
    const stringValue = value.eng || value.en || Object.values(value)[0];
    if (typeof stringValue === 'string') return stringValue;
  }
  return fallback;
}

/**
 * Transform raw API notice to domain Notice
 */
export function transformNotice(raw: RawNotice): Notice {
  // Extract title - can be string or object with language codes
  const title = extractString(raw.TI, 'Untitled Notice');

  // Extract contracting authority - can also be multi-language
  const contractingAuthority = extractString(
    raw['buyer-name'] || raw['organisation-name-buyer'],
    'Unknown Authority'
  );

  // Extract place of performance - can also be multi-language
  const placeOfPerformance = extractString(
    raw['place-of-performance-country-lot'] || raw['place-of-performance-country-part'],
    'Unknown'
  );

  return {
    id: raw.ND || 'unknown',
    title,
    publicationDate: raw.PD || '',
    noticeType: raw.TY || 'unknown',
    contractingAuthority,
    placeOfPerformance,
    cpvCodes: raw['classification-cpv'],
    documentSentDate: raw.DS,
    rawData: raw,
  };
}

/**
 * Transform array of raw notices
 */
export function transformNotices(rawNotices: RawNotice[]): Notice[] {
  return rawNotices.map(transformNotice);
}
