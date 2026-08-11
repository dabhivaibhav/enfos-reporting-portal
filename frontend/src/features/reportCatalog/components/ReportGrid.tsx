import { Box, Card, CardContent, Skeleton } from '@mui/material';
import { ReportCard } from './ReportCard';
import type { ReportMetadata } from '../types';

const gridSx = {
  display: 'grid',
  gap: 2.5,
  gridTemplateColumns: {
    xs: '1fr',
    sm: 'repeat(2, 1fr)',
    md: 'repeat(3, 1fr)',
  },
} as const;

export function ReportGrid({ reports }: { reports: ReportMetadata[] }) {
  return (
    <Box sx={gridSx}>
      {reports.map((report) => (
        <ReportCard key={report.id} report={report} />
      ))}
    </Box>
  );
}

export function ReportGridSkeleton({ count = 3 }: { count?: number }) {
  return (
    <Box sx={gridSx} aria-busy="true" aria-label="Loading reports">
      {Array.from({ length: count }, (_, index) => (
        <Card key={index}>
          <CardContent sx={{ p: 2.5 }}>
            <Skeleton variant="text" width="55%" height={28} />
            <Skeleton variant="text" width="100%" />
            <Skeleton variant="text" width="80%" />
            <Skeleton variant="text" width="45%" sx={{ mt: 2 }} />
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}
