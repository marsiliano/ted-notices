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
 * Transform raw API notice to domain Notice
 */
export function transformNotice(raw: RawNotice): Notice {
  return {
    id: raw.ND || 'unknown',
    title: raw.TI || 'Untitled Notice',
    publicationDate: raw.PD || '',
    noticeType: raw.TY || 'unknown',
    contractingAuthority: raw['AA-NAME'] || 'Unknown Authority',
    placeOfPerformance: raw['RP-COU'] || 'Unknown',
    cpvCodes: raw.PC,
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
