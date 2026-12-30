import SpaceDashboardOutlinedIcon from "@mui/icons-material/SpaceDashboardOutlined";
import PeopleAltOutlinedIcon from "@mui/icons-material/PeopleAltOutlined";
import AccountBalanceOutlinedIcon from "@mui/icons-material/AccountBalanceOutlined";
import AddCircleOutlineRoundedIcon from "@mui/icons-material/AddCircleOutlineRounded";
import RemoveCircleOutlineRoundedIcon from "@mui/icons-material/RemoveCircleOutlineRounded";
import SwapHorizRoundedIcon from "@mui/icons-material/SwapHorizRounded";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import PersonOutlineRoundedIcon from "@mui/icons-material/PersonOutlineRounded";
import AccountBalanceWalletOutlinedIcon from "@mui/icons-material/AccountBalanceWalletOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import BusinessOutlinedIcon from "@mui/icons-material/BusinessOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import AccountTreeOutlinedIcon from "@mui/icons-material/AccountTreeOutlined";

export const superAdminNavigation = [
  {
    path: "dashboard",
    title: "Dashboard",
    icon: SpaceDashboardOutlinedIcon,
  },
  {
    path: "users",
    title: "User Management",
    icon: PeopleAltOutlinedIcon,
  },
  {
    path: "branches",
    title: "Branch Management",
    icon: BusinessOutlinedIcon,
  },
  {
    path: "permissions",
    title: "Menu Permissions",
    icon: SettingsOutlinedIcon,
  },
  {
    path: "advisors",
    title: "Advisor Management",
    icon: AccountTreeOutlinedIcon,
  },
  {
    path: "customers",
    title: "Customer Management",
    icon: PeopleAltOutlinedIcon,
  },
  {
    path: "change-password",
    title: "Change Password",
    icon: LockOutlinedIcon,
  },
];

export const adminNavigation = [
  {
    path: "dashboard",
    title: "Dashboard",
    icon: SpaceDashboardOutlinedIcon,
  },
  {
    path: "customers",
    title: "Customers",
    icon: PeopleAltOutlinedIcon,
  },
  {
    path: "advisors",
    title: "Advisors",
    icon: AccountTreeOutlinedIcon,
  },
  {
    path: "accounts",
    title: "Accounts",
    icon: AccountBalanceOutlinedIcon,
  },
  {
    path: "deposit",
    title: "Deposit",
    icon: AddCircleOutlineRoundedIcon,
  },
  {
    path: "withdrawal",
    title: "Withdrawal",
    icon: RemoveCircleOutlineRoundedIcon,
  },
  {
    path: "transfer",
    title: "Fund Transfer",
    icon: SwapHorizRoundedIcon,
  },
  {
    path: "transactions",
    title: "Transactions",
    icon: ReceiptLongOutlinedIcon,
  },
  {
    path: "change-password",
    title: "Change Password",
    icon: LockOutlinedIcon,
  },
];

export const customerNavigation = [
  {
    path: "dashboard",
    title: "Dashboard",
    icon: SpaceDashboardOutlinedIcon,
  },
  {
    path: "profile",
    title: "My Profile",
    icon: PersonOutlineRoundedIcon,
  },
  {
    path: "accounts",
    title: "My Accounts",
    icon: AccountBalanceWalletOutlinedIcon,
  },
  {
    path: "transfer",
    title: "Fund Transfer",
    icon: SwapHorizRoundedIcon,
  },
  {
    path: "transactions",
    title: "Transaction History",
    icon: ReceiptLongOutlinedIcon,
  },
  {
    path: "change-password",
    title: "Change Password",
    icon: LockOutlinedIcon,
  },
];

export const advisorNavigation = [
  {
    path: "dashboard",
    title: "Dashboard",
    icon: SpaceDashboardOutlinedIcon,
  },
  {
    path: "profile",
    title: "My Profile",
    icon: PersonOutlineRoundedIcon,
  },
  {
    path: "customers",
    title: "My Customers",
    icon: PeopleAltOutlinedIcon,
  },
  {
    path: "advisors",
    title: "Downline Advisors",
    icon: AccountTreeOutlinedIcon,
  },
  {
    path: "change-password",
    title: "Change Password",
    icon: LockOutlinedIcon,
  },
];

export const navigationByRole = {
  SUPER_ADMIN: superAdminNavigation,
  ADMIN: adminNavigation,
  USER: customerNavigation,
  ADVISOR: advisorNavigation,
};
