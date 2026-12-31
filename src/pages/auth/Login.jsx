import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { motion } from "framer-motion";

import {
  Alert,
  Box,
  Button,
  CircularProgress,
  InputAdornment,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import ShieldOutlinedIcon from "@mui/icons-material/ShieldOutlined";

import Brand from "../../components/Brand";
import PasswordField from "../../components/PasswordField";

import {
  clearAuthError,
  login,
  selectAuth,
  dashboardPath,
} from "../../features/auth/authSlice";

export const loginSchema = Yup.object({
  email: Yup.string()
    .trim()
    .email("Enter a valid email address")
    .max(150)
    .required("Email is required"),

  password: Yup.string()
    .test(
      "password-bytes",
      "Password must be at most 72 bytes",
      (value) => !value || new TextEncoder().encode(value).length <= 72,
    )
    .required("Password is required"),
});

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, error } = useSelector(selectAuth);

  const submittingRef = useRef(false);

  const submitCredentials = async (values) => {
    try {
      dispatch(clearAuthError());

      const user = await dispatch(
        login({
          email: values.email.trim().toLowerCase(),
          password: values.password,
        }),
      ).unwrap();

      navigate(dashboardPath(user.role), {
        replace: true,
      });
    } catch {
      // Login errors are handled by the Redux auth slice.
    }
  };

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },

    validationSchema: loginSchema,

    onSubmit: submitCredentials,
  });

  useEffect(() => {
    return () => {
      dispatch(clearAuthError());
    };
  }, [dispatch]);

  const isSubmitting = loading || formik.isSubmitting;

  const fieldProps = (name) => ({
    ...formik.getFieldProps(name),

    id: name,

    error: Boolean(formik.touched[name] && formik.errors[name]),

    helperText:
      formik.touched[name] && formik.errors[name] ? formik.errors[name] : " ",

    disabled: isSubmitting,
  });

  // Support browser and password-manager autofill.
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (loading || submittingRef.current) return;

    submittingRef.current = true;

    const data = new FormData(event.currentTarget);

    const values = {
      email: String(data.get("email") ?? ""),
      password: String(data.get("password") ?? ""),
    };

    formik.setSubmitting(true);

    try {
      await formik.setValues(values, false);

      await formik.setTouched(
        {
          email: true,
          password: true,
        },
        false,
      );

      const errors = await formik.validateForm(values);

      if (!Object.keys(errors).length) {
        await submitCredentials(values);
      }
    } finally {
      formik.setSubmitting(false);
      submittingRef.current = false;
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100dvh",
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          md: "minmax(350px, 0.9fr) minmax(0, 1.1fr)",
        },
      }}
    >
      {/* Left section */}
      <Box
        sx={{
          display: { xs: "none", md: "flex" },
          flexDirection: "column",
          justifyContent: "space-between",
          bgcolor: "#10243a",
          color: "#fff",
          p: { md: 5, lg: 7 },
          position: "relative",
          overflow: "hidden",
          backgroundImage:
            "radial-gradient(ellipse at 100% 0%, #1e686e70, transparent 62%)",
        }}
      >
        <Brand light />

        <Box
          component={motion.div}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          sx={{ maxWidth: 460, py: 8 }}
        >
          <Typography
            component="h2"
            sx={{
              fontSize: { md: "2.8rem", lg: "3.45rem" },
              fontWeight: 750,
              letterSpacing: "-.05em",
              lineHeight: 1.08,
            }}
          >
            Core Banking System
          </Typography>

          <Typography
            sx={{
              mt: 2.5,
              color: "#b5cbd8",
              fontSize: "1.05rem",
              lineHeight: 1.7,
            }}
          >
            Sign in with your Super Admin, Admin, Advisor or User account.
          </Typography>

          <Stack gap={2.5} mt={5}>
            <Stack direction="row" spacing={1.5} alignItems="center">
              <ShieldOutlinedIcon sx={{ color: "#73d0c4" }} />

              <Typography>Role-based access</Typography>
            </Stack>

            <Stack direction="row" spacing={1.5} alignItems="center">
              <ShieldOutlinedIcon sx={{ color: "#73d0c4" }} />

              <Typography>Secure session management</Typography>
            </Stack>

            <Stack direction="row" spacing={1.5} alignItems="center">
              <ShieldOutlinedIcon sx={{ color: "#73d0c4" }} />

              <Typography>Automatic token refresh</Typography>
            </Stack>
          </Stack>
        </Box>

        <Typography variant="body2" color="#b5cbd8">
          Practice environment · No real money
        </Typography>
      </Box>

      {/* Login section */}
      <Box
        sx={{
          display: "grid",
          placeItems: "center",
          p: { xs: 2, sm: 4 },
          bgcolor: "#f3f6f8",
        }}
      >
        <Paper
          component={motion.div}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          variant="outlined"
          sx={{
            width: "100%",
            maxWidth: 465,
            p: { xs: 3, sm: 5 },
            borderRadius: 4,
            boxShadow: "0 16px 40px #10243a0b",
          }}
        >
          <Box
            sx={{
              mb: 4,
              display: { xs: "block", md: "none" },
            }}
          >
            <Brand />
          </Box>

          <Typography component="h1" variant="h4" mb={1}>
            Welcome back
          </Typography>

          <Typography color="text.secondary" mb={3.5}>
            Sign in to your banking account.
          </Typography>

          {error && (
            <Alert
              severity="error"
              sx={{ mb: 2 }}
              onClose={() => dispatch(clearAuthError())}
            >
              {error}
            </Alert>
          )}

          <Box component="form" noValidate onSubmit={handleSubmit}>
            <TextField
              {...fieldProps("email")}
              label="Email address"
              type="email"
              autoComplete="username"
              fullWidth
              slotProps={{
                inputLabel: {
                  shrink: true,
                },

                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailOutlinedIcon fontSize="small" />
                    </InputAdornment>
                  ),
                },
              }}
            />

            <PasswordField
              {...fieldProps("password")}
              autoComplete="current-password"
            />

            <Button
              type="submit"
              variant="contained"
              size="large"
              fullWidth
              disabled={isSubmitting}
              sx={{ mt: 1, py: 1.4 }}
              endIcon={
                isSubmitting ? (
                  <CircularProgress size={19} color="inherit" />
                ) : (
                  <ArrowForwardRoundedIcon />
                )
              }
            >
              {isSubmitting ? "Signing in…" : "Sign in"}
            </Button>
          </Box>

          <Typography
            variant="caption"
            color="text.secondary"
            display="block"
            textAlign="center"
            mt={3}
          >
            For demonstration and learning only.
          </Typography>
        </Paper>
      </Box>
    </Box>
  );
}
