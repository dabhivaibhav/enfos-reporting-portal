import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter } from 'react-router-dom';
import { LandingPage } from './LandingPage';

const REPORTS = [
  { id: 'departments', name: 'Departments', description: 'Org structure', lastUpdated: '2026-08-08T16:45:00Z', rowCount: 7 },
  { id: 'projects', name: 'Projects', description: 'Active work', lastUpdated: '2026-08-11T07:15:00Z', rowCount: 12 },
  { id: 'users', name: 'Users', description: 'People', lastUpdated: '2026-08-10T09:30:00Z', rowCount: 14 },
];

function renderLandingPage() {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter>
        <LandingPage />
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

function mockFetchOnce(response: Partial<Response> | Error) {
  if (response instanceof Error) {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(response));
  } else {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(response));
  }
}

describe('LandingPage', () => {
  beforeEach(() => {
    vi.stubEnv('VITE_API_BASE_URL', 'http://test.local');
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it('renders a card for every available report', async () => {
    mockFetchOnce({ ok: true, json: async () => REPORTS });
    renderLandingPage();

    expect(await screen.findByText('Users')).toBeInTheDocument();
    expect(screen.getByText('Departments')).toBeInTheDocument();
    expect(screen.getByText('Projects')).toBeInTheDocument();
  });

  it('filters reports by name as the user searches', async () => {
    mockFetchOnce({ ok: true, json: async () => REPORTS });
    renderLandingPage();
    await screen.findByText('Users');

    await userEvent.type(screen.getByLabelText('Search reports by name'), 'dep');

    await waitFor(() => expect(screen.queryByText('Users')).not.toBeInTheDocument());
    expect(screen.getByText('Departments')).toBeInTheDocument();
    expect(screen.getByText('1 matching report')).toBeInTheDocument();
  });

  it('shows an empty state when no report name matches the search', async () => {
    mockFetchOnce({ ok: true, json: async () => REPORTS });
    renderLandingPage();
    await screen.findByText('Users');

    await userEvent.type(screen.getByLabelText('Search reports by name'), 'payroll');

    expect(await screen.findByText('No matching reports')).toBeInTheDocument();
  });

  it('shows a retryable error state when the API is unreachable', async () => {
    mockFetchOnce(new TypeError('network down'));
    renderLandingPage();

    expect(await screen.findByText('Could not load reports')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Retry' })).toBeInTheDocument();
  });

  it('shows an empty state when the portal has no reports', async () => {
    mockFetchOnce({ ok: true, json: async () => [] });
    renderLandingPage();

    expect(await screen.findByText('No reports available')).toBeInTheDocument();
  });
});
