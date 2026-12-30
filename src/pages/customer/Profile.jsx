import { useSelector } from "react-redux";
import {
  Avatar,
  Box,
  Button,
  Chip,
  Divider,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { Link } from "react-router-dom";
import { selectAuth } from "../../features/auth/authSlice";
import PageHeading from "../../components/PageHeading";
import { ROLE_CONFIG } from "../../constants/roles";

export default function Profile() {
  const { user } = useSelector(selectAuth);

  const config = ROLE_CONFIG[user.role];
  return (
    <Box>
      <PageHeading title="My Profile" subtitle="Your current login details" />
      <Paper variant="outlined" sx={{ p: { xs: 2.5, sm: 3 }, maxWidth: 680 }}>
        <Stack direction="row" spacing={2} alignItems="center">
          <Avatar
            sx={{
              width: 56,
              height: 56,
              bgcolor: "primary.light",
              color: "primary.dark",
              fontWeight: 700,
            }}
          >
            {(user.name || "U")[0].toUpperCase()}
          </Avatar>
          <Box minWidth={0}>
            <Typography variant="h6" sx={{ overflowWrap: "anywhere" }}>
              {user.name}
            </Typography>
            <Chip size="small" label={config.label} variant="outlined" />
          </Box>
        </Stack>
        <Divider sx={{ my: 3 }} />
        <Typography variant="body2" color="text.secondary">
          Email address
        </Typography>
        <Typography sx={{ overflowWrap: "anywhere" }} fontWeight={600} mt={0.5}>
          {user.email}
        </Typography>
        <Typography variant="body2" color="text.secondary" mt={3}>
          Personal banking details will be added with the Customer Management
          module.
        </Typography>
        <Button
          component={Link}
          to={`/${config.prefix}/change-password`}
          variant="outlined"
          sx={{ mt: 3 }}
        >
          Change Password
        </Button>
      </Paper>
    </Box>
  );
}
