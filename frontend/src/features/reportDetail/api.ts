import { getJson } from '@/shared/api/httpClient';
import type { ReportRow } from './types';

export function fetchReportRows(endpoint: string) {
  return getJson<ReportRow[]>(endpoint);
}

export const reportRowsQueryKey = (reportId: string) => ['report', reportId] as const;
