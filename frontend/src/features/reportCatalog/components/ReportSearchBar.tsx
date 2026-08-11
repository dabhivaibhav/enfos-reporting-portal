import { IconButton, InputAdornment, TextField } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';

interface ReportSearchBarProps {
  value: string;
  onChange: (value: string) => void;
  resultCount: number;
}

export function ReportSearchBar({ value, onChange, resultCount }: ReportSearchBarProps) {
  return (
    <TextField
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder="Search reports by name..."
      size="small"
      fullWidth
      inputProps={{ 'aria-label': 'Search reports by name' }}
      helperText={value ? `${resultCount} matching report${resultCount === 1 ? '' : 's'}` : ' '}
      // Background belongs on the input itself; on the root it also paints the helper text slot.
      sx={{ maxWidth: { sm: 360 }, '& .MuiOutlinedInput-root': { bgcolor: 'background.paper' } }}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <SearchIcon fontSize="small" color="disabled" />
          </InputAdornment>
        ),
        endAdornment: value ? (
          <InputAdornment position="end">
            <IconButton size="small" aria-label="Clear search" onClick={() => onChange('')}>
              <ClearIcon fontSize="small" />
            </IconButton>
          </InputAdornment>
        ) : undefined,
      }}
    />
  );
}
