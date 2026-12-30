import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  AppBar,
  Avatar,
  Box,
  Button,
  Chip,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Toolbar,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import Brand from "../components/Brand";
import { logout, selectAuth } from "../features/auth/authSlice";
import { adminNavigation, customerNavigation } from "./navigation";
import { navigationByRole } from "./navigation";
import { ROLE_CONFIG } from "../constants/roles";

const DRAWER_WIDTH = 252;

function Sidebar({ items, prefix, portalLabel, mobile, onClose, onLogout }) {
  return (
    <Stack sx={{ height: "100%", bgcolor: "#10243a", color: "#fff", p: 2 }}>
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={{ p: 1, mb: 3 }}
      >
        <Brand light subtitle={`${portalLabel.toUpperCase()} PORTAL`} />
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
        sx={{ overflowY: "auto", flex: 1 }}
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
              "&.active": { bgcolor: "#254c60", color: "#fff" },
              "&:hover": { bgcolor: "#213d50" },
            }}
          >
            <ListItemIcon sx={{ minWidth: 38, color: "inherit" }}>
              <Icon fontSize="small" />
            </ListItemIcon>
            <ListItemText
              primary={title}
              primaryTypographyProps={{ fontSize: ".88rem", fontWeight: 550 }}
            />
          </ListItemButton>
        ))}
      </List>
      <Divider sx={{ borderColor: "#ffffff20", my: 2 }} />
      <Button
        onClick={onLogout}
        startIcon={<LogoutRoundedIcon />}
        fullWidth
        sx={{
          color: "#dce8ef",
          justifyContent: "flex-start",
          px: 1.5,
          py: 1.2,
          "&:hover": { bgcolor: "#213d50" },
        }}
      >
        Sign out
      </Button>
    </Stack>
  );
}

export default function PortalLayout() {
  const theme = useTheme();
  const desktop = useMediaQuery(theme.breakpoints.up("md"));
  const [desktopOpen, setDesktopOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user } = useSelector(selectAuth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { prefix, label } = ROLE_CONFIG[user.role];

  const items = navigationByRole[user.role];
  const page =
    items.find(({ path }) => location.pathname === `/${prefix}/${path}`)
      ?.title ?? "Banking Portal";
  const handleLogout = () => {
    dispatch(logout());
    navigate("/login", { replace: true });
  };
  const sidebar = (mobile) => (
    <Sidebar
      items={items}
      prefix={prefix}
      portalLabel={label}
      mobile={mobile}
      onClose={() => setMobileOpen(false)}
      onLogout={handleLogout}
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
      {desktop ? (
        desktopOpen && (
          <Drawer
            variant="permanent"
            sx={{
              width: DRAWER_WIDTH,
              flexShrink: 0,
              "& .MuiDrawer-paper": { width: DRAWER_WIDTH, border: 0 },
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
          ModalProps={{ keepMounted: true }}
          sx={{ "& .MuiDrawer-paper": { width: DRAWER_WIDTH, border: 0 } }}
        >
          {sidebar(true)}
        </Drawer>
      )}
      <Box
        sx={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}
      >
        <AppBar
          position="sticky"
          color="inherit"
          elevation={0}
          sx={{ borderBottom: "1px solid", borderColor: "divider", zIndex: 10 }}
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
              aria-expanded={desktop ? desktopOpen : mobileOpen}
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
            <Stack direction="row" alignItems="center" gap={1}>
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
                {(user.name || user.email || "U").slice(0, 1).toUpperCase()}
              </Avatar>
              <Typography
                variant="body2"
                fontWeight={600}
                noWrap
                sx={{ maxWidth: 150, display: { xs: "none", md: "block" } }}
              >
                {user.name}
              </Typography>
            </Stack>
          </Toolbar>
        </AppBar>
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
        <Box
          component="footer"
          sx={{ px: 3, py: 2, borderTop: "1px solid", borderColor: "divider" }}
        >
          <Typography variant="caption" color="text.secondary">
            CBS · Simulated banking application
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
