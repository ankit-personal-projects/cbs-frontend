<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/authStore'

const router = useRouter()
const authStore = useAuthStore()

const drawer = ref(true)

const menuItems = [
  {
    title: 'Dashboard',
    icon: 'mdi-view-dashboard',
    to: '/admin/dashboard'
  },
  {
    title: 'Customers',
    icon: 'mdi-account-group',
    to: '/admin/customers'
  },
  {
    title: 'Accounts',
    icon: 'mdi-bank',
    to: '/admin/accounts'
  },
  {
    title: 'Deposit',
    icon: 'mdi-cash-plus',
    to: '/admin/deposit'
  },
  {
    title: 'Withdrawal',
    icon: 'mdi-cash-minus',
    to: '/admin/withdrawal'
  },
  {
    title: 'Fund Transfer',
    icon: 'mdi-swap-horizontal',
    to: '/admin/transfer'
  },
  {
    title: 'Transactions',
    icon: 'mdi-history',
    to: '/admin/transactions'
  }
]

const handleLogout = () => {
  authStore.logout()
  router.replace('/login')
}
</script>

<template>

  <v-navigation-drawer
    v-model="drawer"
    color="primary"
  >

    <v-list-item
      title="Mini CBS"
      subtitle="Admin Portal"
      prepend-icon="mdi-bank"
      class="py-4"
    />

    <v-divider />

    <v-list nav>

      <v-list-item
        v-for="item in menuItems"
        :key="item.to"
        :title="item.title"
        :prepend-icon="item.icon"
        :to="item.to"
        rounded="lg"
      />

    </v-list>

    <template #append>
      <div class="pa-3">
        <v-btn
          block
          variant="outlined"
          prepend-icon="mdi-logout"
          @click="handleLogout"
        >
          Logout
        </v-btn>
      </div>
    </template>

  </v-navigation-drawer>

  <v-app-bar elevation="1">

    <v-app-bar-nav-icon
      @click="drawer = !drawer"
    />

    <v-app-bar-title>
      Admin Banking Portal
    </v-app-bar-title>

    <v-spacer />

    <v-icon icon="mdi-account-circle" class="mr-2" />

    <span class="mr-4">
      {{ authStore.user?.name }}
    </span>

  </v-app-bar>

  <v-main class="bg-grey-lighten-4">
    <v-container fluid>
      <router-view />
    </v-container>
  </v-main>

</template>