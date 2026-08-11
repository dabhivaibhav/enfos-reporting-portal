/** Single source of truth for application paths, so a route rename touches one file. */
export const ROUTES = {
  reports: '/reports',
  reportDetail: (reportId: string) => `/reports/${reportId}`,
  reportDetailPattern: '/reports/:reportId',
} as const;
