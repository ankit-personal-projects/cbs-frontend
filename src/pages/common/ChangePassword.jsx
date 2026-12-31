import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Alert, Box, Button, CircularProgress, Paper } from "@mui/material";
import PageHeading from "../../components/PageHeading";
import PasswordField from "../../components/PasswordField";
import { changePasswordApi } from "../../services/authService";
import { getApiError } from "../../utils/errors";
import { changePassword } from "../../features/auth/authSlice";

const schema = Yup.object({
  currentPassword: Yup.string().required("Enter your current password"),
  newPassword: Yup.string()
    .min(12, "Use at least 12 characters")
    .test(
      "bytes",
      "Password must be at most 72 bytes",
      (value) => !value || new TextEncoder().encode(value).length <= 72,
    )
    .notOneOf([Yup.ref("currentPassword")], "New password must be different")
    .required("New password is required"),
  confirmPassword: Yup.string()
    .required("Confirm your new password")
    .oneOf([Yup.ref("newPassword")], "Passwords must match"),
});

export default function ChangePassword() {
  const [notice, setNotice] = useState(null);
  const formik = useFormik({
    initialValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
    validationSchema: schema,
    onSubmit: async (values, helpers) => {
      try {
        await dispatch(
          changePassword({
            currentPassword: values.currentPassword,
            newPassword: values.newPassword,
          }),
        ).unwrap();

        navigate("/login", {
          replace: true,
        });
      } catch (error) {
        helpers.setStatus(
          typeof error === "string" ? error : "Unable to change password",
        );
      } finally {
        helpers.setSubmitting(false);
      }
    },
  });
  const fieldProps = (name) => ({
    ...formik.getFieldProps(name),
    id: name,
    disabled: formik.isSubmitting,
    error: Boolean(formik.touched[name] && formik.errors[name]),
    helperText:
      formik.touched[name] && formik.errors[name] ? formik.errors[name] : " ",
  });

  return (
    <Box>
      <PageHeading
        title="Change Password"
        subtitle="Update the password for your current login."
      />
      <Paper variant="outlined" sx={{ maxWidth: 590, p: { xs: 2.5, sm: 3.5 } }}>
        {notice && (
          <Alert
            sx={{ mb: 2.5 }}
            severity={notice.severity}
            onClose={() => setNotice(null)}
          >
            {notice.message}
          </Alert>
        )}
        <Box component="form" noValidate onSubmit={formik.handleSubmit}>
          <PasswordField
            {...fieldProps("currentPassword")}
            label="Current password"
          />
          <PasswordField
            {...fieldProps("newPassword")}
            label="New password"
            autoComplete="new-password"
          />
          <PasswordField
            {...fieldProps("confirmPassword")}
            label="Confirm new password"
            autoComplete="new-password"
          />
          <Button
            type="submit"
            variant="contained"
            disabled={formik.isSubmitting}
            size="large"
            endIcon={
              formik.isSubmitting ? (
                <CircularProgress size={18} color="inherit" />
              ) : null
            }
          >
            Save password
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}
