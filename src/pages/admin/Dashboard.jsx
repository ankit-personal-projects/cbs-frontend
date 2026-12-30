import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined'
import AccountBalanceOutlinedIcon from '@mui/icons-material/AccountBalanceOutlined'
import AccountBalanceWalletOutlinedIcon from '@mui/icons-material/AccountBalanceWalletOutlined'
import SwapHorizRoundedIcon from '@mui/icons-material/SwapHorizRounded'
import DashboardContent from '../../components/DashboardContent'

const metrics = [
  { title: 'Total Customers', icon: PeopleAltOutlinedIcon, accent: '#126c70', background: '#e4f1f0' },
  { title: 'Total Accounts', icon: AccountBalanceOutlinedIcon, accent: '#275c9b', background: '#e8f0fb' },
  { title: 'Total Balance', icon: AccountBalanceWalletOutlinedIcon, accent: '#a05c16', background: '#fff1df' },
  { title: 'Transactions', icon: SwapHorizRoundedIcon, accent: '#6b4ca5', background: '#f0eafb' }
]

export default function AdminDashboard() {
  return <DashboardContent metrics={metrics} />
}
