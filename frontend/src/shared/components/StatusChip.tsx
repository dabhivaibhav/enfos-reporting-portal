import { Chip } from '@mui/material';

type ChipColor = 'success' | 'default' | 'warning' | 'error' | 'info';

const STATUS_COLORS: Record<string, ChipColor> = {
  active: 'success',
  completed: 'success',
  'in progress': 'info',
  inactive: 'default',
  'on hold': 'warning',
  suspended: 'warning',
  cancelled: 'error',
};

export function StatusChip({ value }: { value: string }) {
  return (
    <Chip
      label={value}
      size="small"
      variant="outlined"
      color={STATUS_COLORS[value.toLowerCase()] ?? 'default'}
    />
  );
}
