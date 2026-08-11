import { useMemo, useState } from 'react';
import { Box, Button, Container, Stack, Typography } from '@mui/material';
import { EmptyState, ErrorState } from '@/shared/components/StateViews';
import { ReportSearchBar } from './components/ReportSearchBar';
import { ReportGrid, ReportGridSkeleton } from './components/ReportGrid';
import { useReports } from './useReports';

export function LandingPage() {
  const { data: reports, isPending, isError, error, refetch } = useReports();
  const [search, setSearch] = useState('');

  const visibleReports = useMemo(() => {
    if (!reports) return [];
    const term = search.trim().toLowerCase();
    if (!term) return reports;
    return reports.filter((report) => report.name.toLowerCase().includes(term));
  }, [reports, search]);

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
      <Stack spacing={1} sx={{ mb: 3 }}>
        <Typography variant="h1">Reports</Typography>
        <Typography variant="body2" sx={{ maxWidth: 640 }}>
          Browse the reports available to you and open one to explore its data.
        </Typography>
      </Stack>

      <Box sx={{ mb: 2 }}>
        <ReportSearchBar value={search} onChange={setSearch} resultCount={visibleReports.length} />
      </Box>

      {isPending && <ReportGridSkeleton />}

      {isError && (
        <ErrorState
          title="Could not load reports"
          message={error instanceof Error ? error.message : 'Unexpected error.'}
          onRetry={() => refetch()}
        />
      )}

      {!isPending && !isError && reports.length === 0 && (
        <EmptyState
          title="No reports available"
          message="No reports have been published to this portal yet. Check back later."
        />
      )}

      {!isPending && !isError && reports.length > 0 && visibleReports.length === 0 && (
        <EmptyState
          title="No matching reports"
          message={`No report names match "${search}". Try a different search term.`}
          action={
            <Button size="small" onClick={() => setSearch('')} sx={{ mt: 1 }}>
              Clear search
            </Button>
          }
        />
      )}

      {!isPending && !isError && visibleReports.length > 0 && <ReportGrid reports={visibleReports} />}
    </Container>
  );
}
