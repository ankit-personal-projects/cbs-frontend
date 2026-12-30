import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { motion } from 'framer-motion'
import { Alert, Box, Button, Chip, CircularProgress, Divider, Paper, Stack, Typography } from '@mui/material'
import RefreshRoundedIcon from '@mui/icons-material/RefreshRounded'
import CircleIcon from '@mui/icons-material/Circle'
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined'
import { selectAuth } from '../features/auth/authSlice'
import { getDashboardApi } from '../services/dashboardService'
import { getApiError } from '../utils/errors'
import PageHeading from './PageHeading'

function MetricCard({ metric, index }) {
  const { title, icon: Icon, accent, background } = metric
  return (
    <Paper component={motion.div} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * .04, duration: .25 }} variant="outlined" sx={{ p: 2.5, minWidth: 0 }}>
      <Box sx={{ width: 42, height: 42, borderRadius: 2.5, color: accent, bgcolor: background, display: 'grid', placeItems: 'center', mb: 2.2 }}><Icon /></Box>
      <Typography color="text.secondary" fontSize=".88rem">{title}</Typography>
      <Typography variant="h4" mt={.5}>—</Typography>
      <Typography variant="caption" color="text.secondary">Not connected yet</Typography>
    </Paper>
  )
}

export default function DashboardContent({ metrics }) {
  const { user } = useSelector(selectAuth)
  const [revision, setRevision] = useState(0)
  const [request, setRequest] = useState({ loading: true, message: '', error: '' })

  useEffect(() => {
    const controller = new AbortController()
    setRequest({ loading: true, message: '', error: '' })
    getDashboardApi(user.role, controller.signal)
      .then((response) => {
        if (!controller.signal.aborted) setRequest({ loading: false, message: response.data?.message || 'Dashboard API connected', error: '' })
      })
      .catch((error) => {
        if (!controller.signal.aborted) setRequest({ loading: false, message: '', error: getApiError(error, 'Unable to load the dashboard.') })
      })
    return () => controller.abort()
  }, [user.role, revision])

  return (
    <Box>
      <PageHeading title={`Welcome, ${user.name || 'Customer'}`} subtitle={user.role === 'ADMIN' ? 'Banking operations overview' : 'Your banking overview'}
        action={<Button variant="outlined" startIcon={<RefreshRoundedIcon />} onClick={() => setRevision((value) => value + 1)} disabled={request.loading}>Refresh</Button>} />
      <Paper sx={{ p: { xs: 2, sm: 2.5 }, mb: 3, bgcolor: '#e4f1f0', border: '1px solid #cce5e2' }}>
        <Stack direction={{ xs: 'column', sm: 'row' }} alignItems={{ xs: 'flex-start', sm: 'center' }} justifyContent="space-between" spacing={2}>
          <Box>
            <Typography fontWeight={700}>Portal connection</Typography>
            <Typography variant="body2" color="text.secondary" mt={.25}>
              {request.loading ? 'Checking dashboard API…' : request.error ? 'The dashboard API could not be reached.' : request.message}
            </Typography>
          </Box>
          <Chip size="small" icon={request.loading ? <CircularProgress size={12} /> : <CircleIcon sx={{ fontSize: '10px !important' }} />} label={request.loading ? 'Checking' : request.error ? 'Unavailable' : 'Connected'} color={request.loading ? 'default' : request.error ? 'error' : 'success'} variant="outlined" />
        </Stack>
      </Paper>
      {request.error && <Alert severity="error" sx={{ mb: 2 }}>{request.error}</Alert>}
      <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2,minmax(0,1fr))', lg: `repeat(${metrics.length},minmax(0,1fr))` } }}>
        {metrics.map((metric, i) => <MetricCard key={metric.title} metric={metric} index={i} />)}
      </Box>
      <Paper variant="outlined" sx={{ mt: 3 }}>
        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ p: 2.5 }}>
          <Typography variant="h6">Recent transactions</Typography>
          <Chip label="Upcoming module" size="small" variant="outlined" />
        </Stack>
        <Divider />
        <Stack alignItems="center" textAlign="center" py={6} px={2} gap={1.2}>
          <ReceiptLongOutlinedIcon sx={{ fontSize: 44, color: 'text.secondary' }} />
          <Typography fontWeight={650}>Transaction history is not connected yet</Typography>
          <Typography variant="body2" color="text.secondary">Account and transaction data will be available after their backend modules are implemented.</Typography>
        </Stack>
      </Paper>
    </Box>
  )
}
