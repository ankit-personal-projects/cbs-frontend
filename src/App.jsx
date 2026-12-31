import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Box, CircularProgress, Typography } from "@mui/material";
import { restoreSession, selectAuth } from "./features/auth/authSlice";
import AppRoutes from "./routes/AppRoutes";
import AuthInitializer from "./components/AuthInitializer";

export default function App() {
  const dispatch = useDispatch();
  const { status } = useSelector(selectAuth);

  useEffect(() => {
    if (status === "checking") dispatch(restoreSession());
  }, [dispatch, status]);

  if (status === "checking") {
    return (
      <Box
        minHeight="100dvh"
        display="grid"
        sx={{ placeContent: "center", justifyItems: "center", gap: 2 }}
      >
        <CircularProgress size={32} aria-label="Checking session" />
        <Typography color="text.secondary">Checking your session…</Typography>
      </Box>
    );
  }

  return (
    <AuthInitializer>
      <AppRoutes />
    </AuthInitializer>
  );
}
