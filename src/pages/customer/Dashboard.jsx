import AccountBalanceWalletOutlinedIcon from '@mui/icons-material/AccountBalanceWalletOutlined'
import AccountBalanceOutlinedIcon from '@mui/icons-material/AccountBalanceOutlined'
import DashboardContent from '../../components/DashboardContent'

const metrics = [
  { title: 'Available Balance', icon: AccountBalanceWalletOutlinedIcon, accent: '#126c70', background: '#e4f1f0' },
  { title: 'My Accounts', icon: AccountBalanceOutlinedIcon, accent: '#275c9b', background: '#e8f0fb' }
]

export default function CustomerDashboard() {
  return <DashboardContent metrics={metrics} />
}
