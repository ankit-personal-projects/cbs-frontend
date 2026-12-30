import { Box, Paper, Stack, Typography, Button } from '@mui/material'
import BuildOutlinedIcon from '@mui/icons-material/BuildOutlined'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import PageHeading from '../../components/PageHeading'
import { dashboardPath, selectAuth } from '../../features/auth/authSlice'

export default function ComingSoon({ title }) {
  const { user } = useSelector(selectAuth)
  return (
    <Box>
      <PageHeading title={title} />
      <Paper variant="outlined" sx={{ py: 7, px: 3 }}>
        <Stack alignItems="center" textAlign="center" spacing={1.5}>
          <BuildOutlinedIcon sx={{ fontSize: 46, color: 'primary.main' }} />
          <Typography variant="h6">Coming soon</Typography>
          <Typography color="text.secondary" maxWidth={460}>This module is not implemented in Day 2. It will be connected once its corresponding Express API is ready.</Typography>
          <Button component={Link} to={dashboardPath(user.role)} variant="outlined" sx={{ mt: 1 }}>Back to dashboard</Button>
        </Stack>
      </Paper>
    </Box>
  )
}
