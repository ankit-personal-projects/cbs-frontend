import { useEffect } from "react";

import { useDispatch, useSelector } from "react-redux";

import { Box, CircularProgress, Typography } from "@mui/material";

import { restoreSession, selectAuth } from "../features/auth/authSlice";

export default function AuthInitializer({ children }) {
  const dispatch = useDispatch();

  const { status } = useSelector(selectAuth);

  useEffect(() => {
    if (status === "idle") {
      dispatch(restoreSession());
    }
  }, [dispatch, status]);

  if (status === "idle" || status === "restoring") {
    return (
      <Box
        minHeight="100dvh"
        display="flex"
        flexDirection="column"
        justifyContent="center"
        alignItems="center"
        gap={2}
      >
        <CircularProgress />

        <Typography color="text.secondary">
          Restoring secure session...
        </Typography>
      </Box>
    );
  }

  return children;
}
