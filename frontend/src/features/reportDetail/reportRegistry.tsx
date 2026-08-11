import type { GridColDef } from '@mui/x-data-grid';
import { StatusChip } from '@/shared/components/StatusChip';
import { formatIsoDate } from '@/shared/formatDate';

/**
 * The single seam that binds a report id to its endpoint and column layout.
 * Adding a report means adding one entry here plus its backend feature package.
 */
export interface ReportDefinition {
  endpoint: string;
  idField: string;
  columns: GridColDef[];
}

const dateColumn = (field: string, headerName: string): GridColDef => ({
  field,
  headerName,
  minWidth: 130,
  flex: 0.8,
  valueFormatter: (value: string | null) => formatIsoDate(value),
});

const statusColumn: GridColDef = {
  field: 'status',
  headerName: 'Status',
  minWidth: 130,
  flex: 0.7,
  renderCell: (params) => <StatusChip value={params.value as string} />,
};

export const REPORT_REGISTRY: Record<string, ReportDefinition> = {
  users: {
    endpoint: '/api/reports/users',
    idField: 'userId',
    columns: [
      { field: 'userId', headerName: 'User ID', minWidth: 110, flex: 0.6 },
      { field: 'name', headerName: 'Name', minWidth: 160, flex: 1 },
      { field: 'email', headerName: 'Email', minWidth: 220, flex: 1.3 },
      { field: 'role', headerName: 'Role', minWidth: 150, flex: 0.9 },
      statusColumn,
      dateColumn('createdDate', 'Created Date'),
    ],
  },
  departments: {
    endpoint: '/api/reports/departments',
    idField: 'departmentId',
    columns: [
      { field: 'departmentId', headerName: 'Department ID', minWidth: 130, flex: 0.6 },
      { field: 'departmentName', headerName: 'Department Name', minWidth: 200, flex: 1.2 },
      { field: 'manager', headerName: 'Manager', minWidth: 160, flex: 1 },
      {
        field: 'employeeCount',
        headerName: 'Employees',
        type: 'number',
        minWidth: 120,
        flex: 0.6,
        align: 'left',
        headerAlign: 'left',
      },
      { field: 'location', headerName: 'Location', minWidth: 150, flex: 0.9 },
    ],
  },
  projects: {
    endpoint: '/api/reports/projects',
    idField: 'projectId',
    columns: [
      { field: 'projectId', headerName: 'Project ID', minWidth: 120, flex: 0.6 },
      { field: 'projectName', headerName: 'Project Name', minWidth: 230, flex: 1.4 },
      { field: 'department', headerName: 'Department', minWidth: 180, flex: 1 },
      { field: 'owner', headerName: 'Owner', minWidth: 150, flex: 0.9 },
      statusColumn,
      dateColumn('startDate', 'Start Date'),
      dateColumn('endDate', 'End Date'),
    ],
  },
};

export function getReportDefinition(reportId: string | undefined): ReportDefinition | undefined {
  return reportId ? REPORT_REGISTRY[reportId] : undefined;
}
