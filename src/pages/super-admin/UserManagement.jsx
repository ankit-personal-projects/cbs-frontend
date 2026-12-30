import { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";

import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
} from "@mui/material";

import PersonAddOutlinedIcon from "@mui/icons-material/PersonAddOutlined";

import PageHeading from "../../components/PageHeading";
import PasswordField from "../../components/PasswordField";

import { createUserApi, getUsersApi } from "../../services/userService";

import { CREATABLE_ROLES, ROLE_CONFIG } from "../../constants/roles";

const validationSchema = Yup.object({
  name: Yup.string().trim().max(100).required("Name is required"),

  email: Yup.string()
    .trim()
    .email("Invalid email")
    .max(150)
    .required("Email is required"),

  password: Yup.string()
    .min(12, "Use at least 12 characters")
    .test(
      "bytes",
      "Password must be at most 72 bytes",
      (value) => !value || new TextEncoder().encode(value).length <= 72,
    )
    .required("Password is required"),

  role: Yup.string().oneOf(CREATABLE_ROLES).required("Role is required"),
});

export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [total, setTotal] = useState(0);
  const [revision, setRevision] = useState(0);

  const [error, setError] = useState("");
  const [formError, setFormError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchUsers = async () => {
      setLoading(true);
      setError("");

      try {
        const response = await getUsersApi({
          page: page + 1,
          limit: rowsPerPage,
          signal: controller.signal,
        });

        if (!controller.signal.aborted) {
          setUsers(response.data.data.users);
          setTotal(response.data.data.total);
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err.response?.data?.message || "Unable to load users");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchUsers();

    return () => controller.abort();
  }, [page, rowsPerPage, revision]);

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      role: "USER",
    },

    validationSchema,

    onSubmit: async (values, helpers) => {
      setFormError("");
      setSuccess("");

      try {
        const response = await createUserApi(values);

        setSuccess(response.data.message);

        helpers.resetForm();
        setOpen(false);
        setPage(0);

        setRevision((previous) => previous + 1);
      } catch (err) {
        setFormError(err.response?.data?.message || "Unable to create user");
      }
    },
  });

  const fieldProps = (name) => ({
    ...formik.getFieldProps(name),

    error: Boolean(formik.touched[name] && formik.errors[name]),

    helperText:
      formik.touched[name] && formik.errors[name] ? formik.errors[name] : " ",

    disabled: formik.isSubmitting,
  });

  const handleOpen = () => {
    formik.resetForm();
    setFormError("");
    setOpen(true);
  };

  const handleClose = () => {
    if (!formik.isSubmitting) {
      setOpen(false);
      formik.resetForm();
      setFormError("");
    }
  };

  const getRoleColor = (role) => {
    switch (role) {
      case "SUPER_ADMIN":
        return "secondary";

      case "ADMIN":
        return "primary";

      case "ADVISOR":
        return "warning";

      case "USER":
        return "success";

      default:
        return "default";
    }
  };

  return (
    <Box>
      <PageHeading
        title="User Management"
        subtitle="Create and view banking login accounts"
        action={
          <Button
            variant="contained"
            startIcon={<PersonAddOutlinedIcon />}
            onClick={handleOpen}
          >
            Create User
          </Button>
        }
      />

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {success && (
        <Alert severity="success" sx={{ mb: 2 }} onClose={() => setSuccess("")}>
          {success}
        </Alert>
      )}

      <Paper variant="outlined">
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow
                sx={{
                  bgcolor: "background.default",
                }}
              >
                <TableCell>ID</TableCell>
                <TableCell>Name</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Role</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={5} align="center">
                    <CircularProgress size={26} />
                  </TableCell>
                </TableRow>
              ) : users.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} align="center">
                    No users found
                  </TableCell>
                </TableRow>
              ) : (
                users.map((user) => (
                  <TableRow key={user.id} hover>
                    <TableCell>{user.id}</TableCell>

                    <TableCell>{user.name}</TableCell>

                    <TableCell>{user.email}</TableCell>

                    <TableCell>
                      <Chip
                        size="small"
                        label={ROLE_CONFIG[user.role]?.label || user.role}
                        color={getRoleColor(user.role)}
                        variant="outlined"
                      />
                    </TableCell>

                    <TableCell>
                      <Chip
                        label={user.status}
                        size="small"
                        color={user.status === "ACTIVE" ? "success" : "error"}
                      />
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <TablePagination
          component="div"
          count={total}
          page={page}
          rowsPerPage={rowsPerPage}
          rowsPerPageOptions={[5, 10, 25, 50]}
          onPageChange={(_, newPage) => {
            setPage(newPage);
          }}
          onRowsPerPageChange={(event) => {
            setRowsPerPage(Number(event.target.value));
            setPage(0);
          }}
        />
      </Paper>

      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <Box component="form" noValidate onSubmit={formik.handleSubmit}>
          <DialogTitle>Create User Account</DialogTitle>

          <DialogContent>
            {formError && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {formError}
              </Alert>
            )}

            <Stack spacing={1} sx={{ pt: 1 }}>
              <TextField label="Full Name" fullWidth {...fieldProps("name")} />

              <TextField
                label="Email Address"
                type="email"
                fullWidth
                {...fieldProps("email")}
              />

              <PasswordField
                label="Password"
                autoComplete="new-password"
                {...fieldProps("password")}
              />

              <TextField select label="Role" fullWidth {...fieldProps("role")}>
                {CREATABLE_ROLES.map((role) => (
                  <MenuItem key={role} value={role}>
                    {ROLE_CONFIG[role].label}
                  </MenuItem>
                ))}
              </TextField>
            </Stack>
          </DialogContent>

          <DialogActions sx={{ px: 3, pb: 3 }}>
            <Button onClick={handleClose} disabled={formik.isSubmitting}>
              Cancel
            </Button>

            <Button
              type="submit"
              variant="contained"
              disabled={formik.isSubmitting}
            >
              {formik.isSubmitting ? "Creating..." : "Create User"}
            </Button>
          </DialogActions>
        </Box>
      </Dialog>
    </Box>
  );
}
