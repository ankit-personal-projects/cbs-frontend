<script setup>
import { ref, reactive } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "../../stores/authStore";

const router = useRouter();
const authStore = useAuthStore();

const form = ref(null);
const showPassword = ref(false);

const credentials = reactive({
  email: "",
  password: "",
});

const emailRules = [
  (value) => !!value || "Email is required",
  (value) => /.+@.+\..+/.test(value) || "Invalid email",
];

const passwordRules = [(value) => !!value || "Password is required"];

const handleLogin = async () => {
  const { valid } = await form.value.validate();

  if (!valid) return;

  const success = await authStore.login(credentials);

  if (success) {
    if (authStore.isAdmin) {
      router.replace("/admin/dashboard");
    } else {
      router.replace("/customer/dashboard");
    }
  }
};
</script>

<template>
  <v-container fluid class="fill-height bg-grey-lighten-4">
    <v-row justify="center" align="center">
      <v-col cols="12" sm="8" md="5" lg="4">
        <v-card class="pa-6" elevation="4" rounded="lg">
          <div class="text-center mb-6">
            <v-icon icon="mdi-bank" size="64" color="primary" />

            <h2 class="mt-3">Core Banking System</h2>

            <p class="text-medium-emphasis mt-2">Sign in to your account</p>
          </div>

          <v-alert
            v-if="authStore.error"
            type="error"
            variant="tonal"
            class="mb-4"
          >
            {{ authStore.error }}
          </v-alert>

          <v-form ref="form" @submit.prevent="handleLogin">
            <v-text-field
              v-model="credentials.email"
              label="Email Address"
              type="email"
              prepend-inner-icon="mdi-email-outline"
              variant="outlined"
              autocomplete="username"
              persistent-placeholder
              :rules="emailRules"
            />

            <v-text-field
              v-model="credentials.password"
              label="Password"
              :type="showPassword ? 'text' : 'password'"
              prepend-inner-icon="mdi-lock-outline"
              :append-inner-icon="showPassword ? 'mdi-eye-off' : 'mdi-eye'"
              @click:append-inner="showPassword = !showPassword"
              variant="outlined"
              autocomplete="current-password"
              persistent-placeholder
              :rules="passwordRules"
            />

            <v-btn
              type="submit"
              color="primary"
              size="large"
              block
              :loading="authStore.loading"
              class="mt-2"
            >
              Login
            </v-btn>
          </v-form>

          <p class="text-center text-caption mt-6">CBS — Banking Portal</p>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>