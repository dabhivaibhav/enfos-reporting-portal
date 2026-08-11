import { describe, expect, it, vi, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { ReportDetailPage } from './ReportDetailPage';

const USER_ROWS = [
  {
    userId: 'USR-1001',
    name: 'Amara Osei',
    email: 'amara.osei@enfos.com',
    role: 'Administrator',
    status: 'Active',
    createdDate: '2023-01-17',
  },
];

function renderDetailPage(reportId: string) {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={[`/reports/${reportId}`]}>
        <Routes>
          <Route path="/reports/:reportId" element={<ReportDetailPage />} />
        </Routes>
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe('ReportDetailPage', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('renders the returned rows in the table', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockImplementation((url: string) =>
        Promise.resolve({
          ok: true,
          json: async () => (url.endsWith('/api/reports') ? [] : USER_ROWS),
        }),
      ),
    );

    renderDetailPage('users');

    expect(await screen.findByText('Amara Osei')).toBeInTheDocument();
    expect(screen.getByText('amara.osei@enfos.com')).toBeInTheDocument();
  });

  it('shows an empty state when the report returns no rows', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => [] }));

    renderDetailPage('users');

    expect(await screen.findByText('No rows to display')).toBeInTheDocument();
  });

  it('shows a retryable error state when the request fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 500, statusText: 'Server Error' }));

    renderDetailPage('users');

    expect(await screen.findByText('Could not load this report')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Retry' })).toBeInTheDocument();
  });

  it('shows a not-found state for an unknown report id', () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => [] }));

    renderDetailPage('payroll');

    expect(screen.getByText('Report not found')).toBeInTheDocument();
  });
});
