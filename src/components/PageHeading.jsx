import { Box, Stack, Typography } from '@mui/material'

export default function PageHeading({ title, subtitle, action }) {
  return (
    <Stack direction={{ xs: 'column', sm: 'row' }} alignItems={{ xs: 'stretch', sm: 'center' }} justifyContent="space-between" spacing={2} mb={3}>
      <Box>
        <Typography component="h1" variant="h4" sx={{ fontSize: { xs: '1.7rem', md: '2rem' } }}>{title}</Typography>
        {subtitle && <Typography color="text.secondary" sx={{ mt: .75 }}>{subtitle}</Typography>}
      </Box>
      {action}
    </Stack>
  )
}
