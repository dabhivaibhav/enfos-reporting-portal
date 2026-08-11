import { lazy, Suspense } from 'react';
import { Box, CircularProgress, CssBaseline, ThemeProvider } from '@mui/material';
import { QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppHeader } from '@/shared/components/AppHeader';
import { LandingPage } from '@/features/reportCatalog/LandingPage';
import { theme } from '@/shared/theme/theme';
import { queryClient } from './queryClient';
import { ROUTES } from './routes';

// The data grid is only needed on the detail route; splitting it keeps the landing page bundle small.
const ReportDetailPage = lazy(() =>
  import('@/features/reportDetail/ReportDetailPage').then((module) => ({ default: module.ReportDetailPage })),
);

function RouteFallback() {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
      <CircularProgress />
    </Box>
  );
}

export function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
            <AppHeader />
            <Suspense fallback={<RouteFallback />}>
              <Routes>
                <Route path={ROUTES.reports} element={<LandingPage />} />
                <Route path={ROUTES.reportDetailPattern} element={<ReportDetailPage />} />
                <Route path="*" element={<Navigate to={ROUTES.reports} replace />} />
              </Routes>
            </Suspense>
          </Box>
        </BrowserRouter>
      </QueryClientProvider>
    </ThemeProvider>
  );
}
