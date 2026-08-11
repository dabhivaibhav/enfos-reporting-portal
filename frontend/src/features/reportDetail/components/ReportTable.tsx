import { DataGrid, type GridColDef, type GridRowsProp } from '@mui/x-data-grid';
import { EmptyState } from '@/shared/components/StateViews';

interface ReportTableProps {
  rows: GridRowsProp;
  columns: GridColDef[];
  idField: string;
  loading: boolean;
}

function NoRowsOverlay() {
  return (
    <EmptyState
      title="No rows to display"
      message="This report ran successfully but returned no data."
    />
  );
}

export function ReportTable({ rows, columns, idField, loading }: ReportTableProps) {
  return (
    <DataGrid
      rows={rows}
      columns={columns}
      loading={loading}
      getRowId={(row) => row[idField] as string}
      disableRowSelectionOnClick
      initialState={{ pagination: { paginationModel: { pageSize: 10 } } }}
      pageSizeOptions={[10, 25, 50]}
      slots={{ noRowsOverlay: NoRowsOverlay }}
      sx={{
        bgcolor: 'background.paper',
        border: '1px solid #e3e8ef',
        '--DataGrid-overlayHeight': '260px',
        '& .MuiDataGrid-columnHeaders': { bgcolor: '#f8fafc' },
        '& .MuiDataGrid-columnHeaderTitle': { fontWeight: 650 },
        '& .MuiDataGrid-cell:focus, & .MuiDataGrid-cell:focus-within': { outline: 'none' },
      }}
    />
  );
}
