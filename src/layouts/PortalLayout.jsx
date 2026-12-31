import { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  NavLink,
  Outlet,
  useLocation,
  useNavigate,
} from "react-router-dom";

import {
  Alert,
  AppBar,
  Avatar,
  Box,
  Button,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Snackbar,
  Stack,
  Toolbar,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";

import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import DevicesOutlinedIcon from "@mui/icons-material/DevicesOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";

import Brand from "../components/Brand";

import {
  logout,
  logoutAll,
  selectAuth,
} from "../features/auth/authSlice";

import { navigationByRole } from "./navigation";
import { ROLE_CONFIG } from "../constants/roles";

const DRAWER_WIDTH = 252;

// Sidebar component

function Sidebar({
  items,
  prefix,
  portalLabel,
  mobile,
  onClose,
  onLogout,
  logoutLoading,
}) {
  return (
    <Stack
      sx={{
        height: "100%",
        bgcolor: "#10243a",
        color: "#fff",
        p: 2,
      }}
    >
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={{ p: 1, mb: 3 }}
      >
        <Brand
          light
          subtitle={`${portalLabel.toUpperCase()} PORTAL`}
        />

        {mobile && (
          <IconButton
            onClick={onClose}
            aria-label="Close navigation"
            sx={{ color: "#dbe7ef" }}
          >
            <CloseRoundedIcon />
          </IconButton>
        )}
      </Stack>

      <List
        disablePadding
        component="nav"
        aria-label="Banking navigation"
        sx={{
          overflowY: "auto",
          flex: 1,
        }}
      >
        {items.map(({ path, title, icon: Icon }) => (
          <ListItemButton
            key={path}
            component={NavLink}
            to={`/${prefix}/${path}`}
            end
            onClick={onClose}
            sx={{
              borderRadius: 2,
              color: "#b9cbd7",
              mb: 0.6,
              py: 1.05,

              "&.active": {
                bgcolor: "#254c60",
                color: "#fff",
              },

              "&:hover": {
                bgcolor: "#213d50",
              },
            }}
          >
            <ListItemIcon
              sx={{
                minWidth: 38,
                color: "inherit",
              }}
            >
              <Icon fontSize="small" />
            </ListItemIcon>

            <ListItemText
              primary={title}
              primaryTypographyProps={{
                fontSize: ".88rem",
                fontWeight: 550,
              }}
            />
          </ListItemButton>
        ))}
      </List>

      <Divider
        sx={{
          borderColor: "#ffffff20",
          my: 2,
        }}
      />

      <Button
        onClick={onLogout}
        disabled={logoutLoading}
        startIcon={
          logoutLoading ? (
            <CircularProgress
              size={18}
              color="inherit"
            />
          ) : (
            <LogoutRoundedIcon />
          )
        }
        fullWidth
        sx={{
          color: "#dce8ef",
          justifyContent: "flex-start",
          px: 1.5,
          py: 1.2,

          "&:hover": {
            bgcolor: "#213d50",
          },

          "&.Mui-disabled": {
            color: "#8fa5b5",
          },
        }}
      >
        {logoutLoading ? "Signing out..." : "Sign out"}
      </Button>
    </Stack>
  );
}

// Main portal layout

export default function PortalLayout() {
  const theme = useTheme();

  const desktop = useMediaQuery(
    theme.breakpoints.up("md"),
  );

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { user } = useSelector(selectAuth);

  const [desktopOpen, setDesktopOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  const [logoutLoading, setLogoutLoading] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  const [profileAnchor, setProfileAnchor] = useState(null);

  const [confirmLogoutAll, setConfirmLogoutAll] =
    useState(false);

  const logoutInProgress = useRef(false);

  const profileMenuOpen = Boolean(profileAnchor);

  // Prevent rendering errors when session expires.
  if (!user || !ROLE_CONFIG[user.role]) {
    return null;
  }

  const { prefix, label } = ROLE_CONFIG[user.role];

  const items = navigationByRole[user.role] || [];

  const page =
    items.find(
      ({ path }) =>
        location.pathname === `/${prefix}/${path}`,
    )?.title ?? "Banking Portal";

  // Profile menu

  const handleProfileOpen = (event) => {
    setProfileAnchor(event.currentTarget);
  };

  const handleProfileClose = () => {
    setProfileAnchor(null);
  };

  // Logout current device

  const handleLogout = async () => {
    if (logoutInProgress.current) return;

    logoutInProgress.current = true;

    setLogoutLoading(true);
    setLogoutError("");

    handleProfileClose();

    try {
      await dispatch(logout()).unwrap();

      navigate("/login", {
        replace: true,
      });
    } catch (error) {
      setLogoutError(
        typeof error === "string"
          ? error
          : "Unable to sign out. Please try again.",
      );
    } finally {
      setLogoutLoading(false);
      logoutInProgress.current = false;
    }
  };

  // Open logout all devices confirmation

  const handleLogoutAllRequest = () => {
    handleProfileClose();
    setConfirmLogoutAll(true);
  };

  // Logout from all devices

  const handleLogoutAll = async () => {
    if (logoutInProgress.current) return;

    logoutInProgress.current = true;

    setLogoutLoading(true);
    setLogoutError("");

    try {
      await dispatch(logoutAll()).unwrap();

      setConfirmLogoutAll(false);

      navigate("/login", {
        replace: true,
      });
    } catch (error) {
      setConfirmLogoutAll(false);

      setLogoutError(
        typeof error === "string"
          ? error
          : "Unable to sign out from all devices.",
      );
    } finally {
      setLogoutLoading(false);
      logoutInProgress.current = false;
    }
  };

  // Navigate to change password page

  const handleChangePassword = () => {
    handleProfileClose();

    navigate(`/${prefix}/change-password`);
  };

  const sidebar = (mobile) => (
    <Sidebar
      items={items}
      prefix={prefix}
      portalLabel={label}
      mobile={mobile}
      onClose={() => setMobileOpen(false)}
      onLogout={handleLogout}
      logoutLoading={logoutLoading}
    />
  );

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100dvh",
        bgcolor: "background.default",
      }}
    >
      {/* Desktop and mobile sidebar */}

      {desktop ? (
        desktopOpen && (
          <Drawer
            variant="permanent"
            sx={{
              width: DRAWER_WIDTH,
              flexShrink: 0,

              "& .MuiDrawer-paper": {
                width: DRAWER_WIDTH,
                border: 0,
              },
            }}
          >
            {sidebar(false)}
          </Drawer>
        )
      ) : (
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          ModalProps={{
            keepMounted: true,
          }}
          sx={{
            "& .MuiDrawer-paper": {
              width: DRAWER_WIDTH,
              border: 0,
            },
          }}
        >
          {sidebar(true)}
        </Drawer>
      )}

      {/* Main content */}

      <Box
        sx={{
          flex: 1,
          minWidth: 0,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Header */}

        <AppBar
          position="sticky"
          color="inherit"
          elevation={0}
          sx={{
            borderBottom: "1px solid",
            borderColor: "divider",
            zIndex: 10,
          }}
        >
          <Toolbar
            sx={{
              minHeight: { xs: 64, sm: 72 },
              gap: 1.5,
              px: { xs: 1.5, sm: 3 },
            }}
          >
            <IconButton
              aria-label="Toggle navigation"
              aria-expanded={
                desktop ? desktopOpen : mobileOpen
              }
              onClick={() =>
                desktop
                  ? setDesktopOpen((value) => !value)
                  : setMobileOpen((value) => !value)
              }
            >
              <MenuRoundedIcon />
            </IconButton>

            <Box sx={{ minWidth: 0, flex: 1 }}>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{
                  display: {
                    xs: "none",
                    sm: "block",
                  },
                }}
              >
                {label} Portal
              </Typography>

              <Typography fontWeight={700} noWrap>
                {page}
              </Typography>
            </Box>

            <Chip
              label={label}
              size="small"
              color="primary"
              variant="outlined"
              sx={{
                display: {
                  xs: "none",
                  sm: "flex",
                },
              }}
            />

            {/* Profile button */}

            <Button
              onClick={handleProfileOpen}
              disabled={logoutLoading}
              aria-label="Open profile menu"
              aria-haspopup="menu"
              aria-expanded={profileMenuOpen}
              sx={{
                color: "text.primary",
                textTransform: "none",
                minWidth: 0,
                borderRadius: 2,
                px: 1,
              }}
            >
              <Stack
                direction="row"
                alignItems="center"
                gap={1}
              >
                <Avatar
                  sx={{
                    width: 35,
                    height: 35,
                    fontWeight: 700,
                    fontSize: 14,
                    bgcolor: "#def1f0",
                    color: "#0d5256",
                  }}
                >
                  {(user.name || user.email || "U")
                    .slice(0, 1)
                    .toUpperCase()}
                </Avatar>

                <Typography
                  variant="body2"
                  fontWeight={600}
                  noWrap
                  sx={{
                    maxWidth: 150,
                    display: {
                      xs: "none",
                      md: "block",
                    },
                  }}
                >
                  {user.name}
                </Typography>

                <KeyboardArrowDownRoundedIcon
                  fontSize="small"
                />
              </Stack>
            </Button>

            {/* Profile dropdown */}

            <Menu
              anchorEl={profileAnchor}
              open={profileMenuOpen}
              onClose={handleProfileClose}
              anchorOrigin={{
                vertical: "bottom",
                horizontal: "right",
              }}
              transformOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
              slotProps={{
                paper: {
                  sx: {
                    minWidth: 260,
                    maxWidth: "calc(100vw - 32px)",
                    mt: 1,
                    borderRadius: 2,
                  },
                },
              }}
            >
              <Box sx={{ px: 2, py: 1.5 }}>
                <Typography fontWeight={700}>
                  {user.name}
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ overflowWrap: "anywhere" }}
                >
                  {user.email}
                </Typography>

                <Chip
                  label={label}
                  size="small"
                  color="primary"
                  variant="outlined"
                  sx={{ mt: 1 }}
                />
              </Box>

              <Divider />

              <MenuItem onClick={handleChangePassword}>
                <ListItemIcon>
                  <LockOutlinedIcon fontSize="small" />
                </ListItemIcon>

                Change Password
              </MenuItem>

              <Divider />

              <MenuItem
                onClick={handleLogout}
                disabled={logoutLoading}
              >
                <ListItemIcon>
                  <LogoutRoundedIcon fontSize="small" />
                </ListItemIcon>

                Sign out
              </MenuItem>

              <MenuItem
                onClick={handleLogoutAllRequest}
                disabled={logoutLoading}
                sx={{ color: "error.main" }}
              >
                <ListItemIcon sx={{ color: "inherit" }}>
                  <DevicesOutlinedIcon fontSize="small" />
                </ListItemIcon>

                Logout All Devices
              </MenuItem>
            </Menu>
          </Toolbar>
        </AppBar>

        {/* Page content */}

        <Box
          component="main"
          sx={{
            px: { xs: 2, md: 3.5, xl: 5 },
            py: { xs: 2.5, md: 4 },
            flex: 1,
            width: "100%",
            maxWidth: 1536,
            mx: "auto",
          }}
        >
          <Outlet />
        </Box>

        {/* Footer */}

        <Box
          component="footer"
          sx={{
            px: 3,
            py: 2,
            borderTop: "1px solid",
            borderColor: "divider",
          }}
        >
          <Typography
            variant="caption"
            color="text.secondary"
          >
            CBS · Simulated banking application
          </Typography>
        </Box>
      </Box>

      {/* Logout all devices confirmation */}

      <Dialog
        open={confirmLogoutAll}
        onClose={() => {
          if (!logoutLoading) {
            setConfirmLogoutAll(false);
          }
        }}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle>
          Logout All Devices
        </DialogTitle>

        <DialogContent>
          <DialogContentText>
            Are you sure you want to sign out from all
            devices? All active sessions, including your
            current session, will be revoked.
          </DialogContentText>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button
            onClick={() => setConfirmLogoutAll(false)}
            disabled={logoutLoading}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            color="error"
            onClick={handleLogoutAll}
            disabled={logoutLoading}
            startIcon={
              logoutLoading ? (
                <CircularProgress
                  size={18}
                  color="inherit"
                />
              ) : (
                <LogoutRoundedIcon />
              )
            }
          >
            {logoutLoading
              ? "Signing out..."
              : "Logout All Devices"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Logout error notification */}

      <Snackbar
        open={Boolean(logoutError)}
        autoHideDuration={5000}
        onClose={() => setLogoutError("")}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
      >
        <Alert
          severity="error"
          variant="filled"
          onClose={() => setLogoutError("")}
          sx={{ width: "100%" }}
        >
          {logoutError}
        </Alert>
      </Snackbar>
    </Box>
  );
}