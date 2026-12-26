<script setup>
import { ref, onMounted } from 'vue'
import { useAuthStore } from '../../stores/authStore'
import api from '../../services/api'

const authStore = useAuthStore()

const message = ref('')
const loading = ref(false)
const error = ref('')

const cards = [
  {
    title: 'Total Customers',
    value: 0,
    icon: 'mdi-account-group',
    color: 'primary'
  },
  {
    title: 'Total Accounts',
    value: 0,
    icon: 'mdi-bank',
    color: 'success'
  },
  {
    title: 'Total Balance',
    value: '₹0.00',
    icon: 'mdi-wallet',
    color: 'warning'
  },
  {
    title: 'Transactions',
    value: 0,
    icon: 'mdi-swap-horizontal',
    color: 'info'
  }
]

const fetchDashboard = async () => {
  loading.value = true

  try {
    const response = await api.get('/admin/dashboard')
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
    Banking Dashboard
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

    <v-col
      v-for="card in cards"
      :key="card.title"
      cols="12"
      sm="6"
      lg="3"
    >

      <v-card class="pa-4" elevation="1">

        <v-icon
          :icon="card.icon"
          :color="card.color"
          size="36"
        />

        <p class="mt-3 text-medium-emphasis">
          {{ card.title }}
        </p>

        <h2>{{ card.value }}</h2>

      </v-card>

    </v-col>

  </v-row>

  <v-alert
    v-if="message"
    type="success"
    variant="tonal"
    class="mt-5"
  >
    {{ message }}
  </v-alert>

</template>