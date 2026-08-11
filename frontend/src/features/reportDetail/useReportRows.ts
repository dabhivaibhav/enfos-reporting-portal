import { useQuery } from '@tanstack/react-query';
import { fetchReportRows, reportRowsQueryKey } from './api';

export function useReportRows(reportId: string, endpoint: string) {
  return useQuery({
    queryKey: reportRowsQueryKey(reportId),
    queryFn: () => fetchReportRows(endpoint),
  });
}
