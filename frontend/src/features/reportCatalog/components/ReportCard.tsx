import { Box, Card, CardActionArea, CardContent, Chip, Typography } from '@mui/material';
import TableChartIcon from '@mui/icons-material/TableChart';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useNavigate } from 'react-router-dom';
import { formatTimestamp } from '@/shared/formatDate';
import { ROUTES } from '@/app/routes';
import type { ReportMetadata } from '../types';

interface ReportCardProps {
  report: ReportMetadata;
}

export function ReportCard({ report }: ReportCardProps) {
  const navigate = useNavigate();

  return (
    <Card sx={{ height: '100%' }}>
      <CardActionArea
        onClick={() => navigate(ROUTES.reportDetail(report.id))}
        sx={{ height: '100%', alignItems: 'stretch' }}
      >
        <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, height: '100%', p: 2.5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <TableChartIcon color="primary" fontSize="small" />
              <Typography variant="h3">{report.name}</Typography>
            </Box>
            <Chip label={`${report.rowCount} rows`} size="small" variant="outlined" />
          </Box>

          <Typography variant="body2" sx={{ flexGrow: 1 }}>
            {report.description}
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 0.5 }}>
            <Typography variant="caption" color="text.secondary">
              Updated {formatTimestamp(report.lastUpdated)}
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: 'primary.main' }}>
              <Typography variant="button">Open report</Typography>
              <ArrowForwardIcon fontSize="small" />
            </Box>
          </Box>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
