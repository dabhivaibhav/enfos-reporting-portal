import { Box, Breadcrumbs, Button, Container, Link as MuiLink, Stack, Typography } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ErrorState } from '@/shared/components/StateViews';
import { ROUTES } from '@/app/routes';
import { useReports } from '@/features/reportCatalog/useReports';
import { ReportTable } from './components/ReportTable';
import { getReportDefinition } from './reportRegistry';
import { useReportRows } from './useReportRows';

export function ReportDetailPage() {
  const { reportId } = useParams<{ reportId: string }>();
  const definition = getReportDefinition(reportId);

  if (!reportId || !definition) {
    return <UnknownReport reportId={reportId} />;
  }

  return <ReportDetailContent reportId={reportId} definition={definition} />;
}

function UnknownReport({ reportId }: { reportId?: string }) {
  const navigate = useNavigate();
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
      <ErrorState
        title="Report not found"
        message={`There is no report called "${reportId ?? ''}" in this portal.`}
      />
      <Button startIcon={<ArrowBackIcon />} onClick={() => navigate(ROUTES.reports)} sx={{ mt: 2 }}>
        Back to reports
      </Button>
    </Container>
  );
}

interface ReportDetailContentProps {
  reportId: string;
  definition: NonNullable<ReturnType<typeof getReportDefinition>>;
}

function ReportDetailContent({ reportId, definition }: ReportDetailContentProps) {
  const { data: rows, isPending, isError, error, refetch } = useReportRows(reportId, definition.endpoint);
  const { data: reports, refetch: refetchCatalog } = useReports();
  const metadata = reports?.find((report) => report.id === reportId);

  // The catalog request only supplies the title/description, but it fails alongside the
  // rows request when the API is down, so a retry has to recover both.
  const retryAll = () => {
    void refetch();
    void refetchCatalog();
  };

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
      <Breadcrumbs sx={{ mb: 1.5 }}>
        <MuiLink component={Link} to={ROUTES.reports} underline="hover" color="inherit" variant="body2">
          Reports
        </MuiLink>
        <Typography variant="body2" color="text.primary">
          {metadata?.name ?? reportId}
        </Typography>
      </Breadcrumbs>

      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={2}
        sx={{ mb: 3, alignItems: { sm: 'flex-start' }, justifyContent: 'space-between' }}
      >
        <Stack spacing={0.5}>
          <Typography variant="h1">{metadata?.name ?? reportId}</Typography>
          {metadata?.description && (
            <Typography variant="body2" sx={{ maxWidth: 640 }}>
              {metadata.description}
            </Typography>
          )}
        </Stack>
        <Button
          component={Link}
          to={ROUTES.reports}
          startIcon={<ArrowBackIcon />}
          variant="outlined"
          sx={{ flexShrink: 0 }}
        >
          Back to reports
        </Button>
      </Stack>

      {isError ? (
        <ErrorState
          title="Could not load this report"
          message={error instanceof Error ? error.message : 'Unexpected error.'}
          onRetry={retryAll}
        />
      ) : (
        <Box sx={{ height: 620, width: '100%' }}>
          <ReportTable
            rows={rows ?? []}
            columns={definition.columns}
            idField={definition.idField}
            loading={isPending}
          />
        </Box>
      )}
    </Container>
  );
}
