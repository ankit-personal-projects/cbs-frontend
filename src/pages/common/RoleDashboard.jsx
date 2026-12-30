import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  Alert,
  Box,
  Button,
  Paper,
  Stack,
  Typography,
  CircularProgress,
} from "@mui/material";

import PageHeading from "../../components/PageHeading";
import { selectAuth } from "../../features/auth/authSlice";
import { getDashboardApi } from "../../services/dashboardService";
import { ROLE_CONFIG, ROLES } from "../../constants/roles";

export default function RoleDashboard() {
  const { user } = useSelector(selectAuth);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const role = user.role;
  const config = ROLE_CONFIG[role];

  useEffect(() => {
    const controller = new AbortController();

    const fetchDashboard = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await getDashboardApi(role, controller.signal);

        if (!controller.signal.aborted) {
          setMessage(response.data.message);
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err.response?.data?.message || "Unable to load dashboard");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchDashboard();

    return () => controller.abort();
  }, [role]);

  return (
    <Box>
      <PageHeading
        title={`Welcome, ${user.name}`}
        subtitle={`${config.label} Banking Dashboard`}
      />

      {loading && <CircularProgress size={28} />}

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {message && !error && (
        <Alert severity="success" sx={{ mb: 3 }}>
          {message}
        </Alert>
      )}

      <Paper
        component={motion.div}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        variant="outlined"
        sx={{ p: 3 }}
      >
        <Stack spacing={2} alignItems="flex-start">
          <Typography variant="h6">{config.label} Portal</Typography>

          <Typography color="text.secondary">
            {role === ROLES.SUPER_ADMIN
              ? "Manage user login accounts and banking configuration."
              : "Manage your profile and upcoming customer onboarding operations."}
          </Typography>

          {role === ROLES.SUPER_ADMIN && (
            <Button
              component={Link}
              to="/super-admin/users"
              variant="contained"
            >
              Manage Users
            </Button>
          )}
        </Stack>
      </Paper>
    </Box>
  );
}
