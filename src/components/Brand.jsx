import { Box, Stack, Typography } from "@mui/material";
import AccountBalanceRoundedIcon from "@mui/icons-material/AccountBalanceRounded";

export default function Brand({ light = false, subtitle = "CORE BANKING SYSTEM" }) {
  return (
    <Stack direction="row" alignItems="center" spacing={1.5}>
      <Box
        sx={{
          width: 42,
          height: 42,
          borderRadius: 2.4,
          display: "grid",
          placeItems: "center",
          bgcolor: light ? "#2c8386" : "primary.main",
          color: "white",
          flexShrink: 0,
        }}
      >
        <AccountBalanceRoundedIcon fontSize="medium" />
      </Box>
      <Box>
        <Typography
          sx={{
            fontWeight: 800,
            fontSize: "1.05rem",
            lineHeight: 1.2,
            color: light ? "#fff" : "text.primary",
          }}
        >
          CBS
        </Typography>
        <Typography
          variant="caption"
          sx={{
            color: light ? "#a9c4d0" : "text.secondary",
            fontSize: ".66rem",
            letterSpacing: ".13em",
            fontWeight: 600,
          }}
        >
          {subtitle}
        </Typography>
      </Box>
    </Stack>
  );
}