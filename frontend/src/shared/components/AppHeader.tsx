import { AppBar, Box, Container, Toolbar, Typography } from '@mui/material';
import AssessmentIcon from '@mui/icons-material/Assessment';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/app/routes';

export function AppHeader() {
  return (
    <AppBar position="sticky" elevation={0} color="inherit" sx={{ borderBottom: '1px solid #e3e8ef' }}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ gap: 1.5 }}>
          <Box
            component={Link}
            to={ROUTES.reports}
            sx={{ display: 'flex', alignItems: 'center', gap: 1.5, textDecoration: 'none', color: 'inherit' }}
          >
            <AssessmentIcon color="primary" />
            <Box>
              <Typography variant="h3" component="span" sx={{ display: 'block', lineHeight: 1.2 }}>
                Enfos Reporting
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Internal reporting portal
              </Typography>
            </Box>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
