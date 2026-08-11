import { useQuery } from '@tanstack/react-query';
import { fetchReports, reportCatalogQueryKey } from './api';

export function useReports() {
  return useQuery({
    queryKey: reportCatalogQueryKey,
    queryFn: fetchReports,
  });
}
