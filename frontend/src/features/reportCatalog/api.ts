import { getJson } from '@/shared/api/httpClient';
import type { ReportMetadata } from './types';

export function fetchReports() {
  return getJson<ReportMetadata[]>('/api/reports');
}

export const reportCatalogQueryKey = ['reports'] as const;
