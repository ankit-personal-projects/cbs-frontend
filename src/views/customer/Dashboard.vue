<script setup>
import { ref, onMounted } from 'vue'
import { useAuthStore } from '../../stores/authStore'
import api from '../../services/api'

const authStore = useAuthStore()

const message = ref('')
const loading = ref(false)
const error = ref('')

const fetchDashboard = async () => {
  loading.value = true

  try {
    const response = await api.get('/customer/dashboard')
    message.value = response.data.message
  } catch (err) {
    error.value =
      err.response?.data?.message || 'Something went wrong'
  } finally {
    loading.value = false
  }
}

onMounted(fetchDashboard)
</script>

<template>

  <h2 class="mb-2">
    Welcome, {{ authStore.user?.name }}
  </h2>

  <p class="text-medium-emphasis mb-5">
    Customer Banking Dashboard
  </p>

  <v-progress-linear
    v-if="loading"
    indeterminate
    color="primary"
  />

  <v-alert
    v-if="error"
    type="error"
    class="mb-4"
  >
    {{ error }}
  </v-alert>

  <v-row>

    <v-col cols="12" md="6">
      <v-card color="primary" class="pa-6">

        <v-icon icon="mdi-wallet" size="40" />

        <p class="mt-3">Available Balance</p>

        <h1>₹0.00</h1>

      </v-card>
    </v-col>

    <v-col cols="12" md="6">
      <v-card class="pa-6">

        <v-icon
          icon="mdi-bank"
          color="primary"
          size="40"
        />

        <p class="mt-3">My Accounts</p>

        <h1>0</h1>

      </v-card>
    </v-col>

  </v-row>

  <v-card class="mt-5 pa-4">

    <v-card-title>
      Recent Transactions
    </v-card-title>

    <v-card-text>
      No transactions available.
    </v-card-text>

  </v-card>

  <v-alert
    v-if="message"
    type="success"
    variant="tonal"
    class="mt-5"
  >
    {{ message }}
  </v-alert>

</template>