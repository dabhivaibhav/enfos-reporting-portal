import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
      staleTime: 30_000,
      // The API is same-host, so the default 'online' mode buys nothing: connectivity
      // detection cannot tell us whether a localhost service is up. Attempt the request
      // regardless and let a failure surface as an error rather than a paused query.
      networkMode: 'always',
    },
  },
});
