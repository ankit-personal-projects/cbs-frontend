import { useState } from 'react'
import { TextField, InputAdornment, IconButton } from '@mui/material'
import LockOutlinedIcon from '@mui/icons-material/LockOutlined'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined'

export default function PasswordField({ label = 'Password', autoComplete = 'current-password', ...props }) {
  const [visible, setVisible] = useState(false)
  return (
    <TextField
      {...props}
      label={label}
      autoComplete={autoComplete}
      type={visible ? 'text' : 'password'}
      slotProps={{
        inputLabel: { shrink: true },
        input: {
          startAdornment: <InputAdornment position="start"><LockOutlinedIcon fontSize="small" /></InputAdornment>,
          endAdornment: (
            <InputAdornment position="end">
              <IconButton edge="end" aria-label={visible ? 'Hide password' : 'Show password'} onClick={() => setVisible((value) => !value)} onMouseDown={(event) => event.preventDefault()}>
                {visible ? <VisibilityOffOutlinedIcon fontSize="small" /> : <VisibilityOutlinedIcon fontSize="small" />}
              </IconButton>
            </InputAdornment>
          )
        }
      }}
    />
  )
}
