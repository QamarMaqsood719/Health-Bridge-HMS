<template>
  <div class="d-flex" id="layout">
    <!-- Apna Sidebar Component -->
    <SidebarPage />

    <!-- Main content area -->
    <div class="main-content flex-grow-1">
      <!-- Header -->
      <header class="header bg-white border-bottom d-flex justify-content-between align-items-center p-3">
        <h5 class="mb-0 text-primary">Admin Panel</h5>
        <div>
          <span class="me-3 text-muted">Welcome, {{ user.name }} ({{ user.role }})</span>
          <button class="btn btn-outline-danger btn-sm" @click="logout">
            <i class="fas fa-sign-out-alt me-1"></i> Logout
          </button>
        </div>
      </header>

      <!-- Dynamic page content -->
      <main class="p-4">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script>
import SidebarPage from '../components/shared/SidebarPage.vue'

export default {
  name: 'AdminLayout',
  components: {
    SidebarPage
  },
  data() {
    return {
      user: JSON.parse(localStorage.getItem('user')) || { name: 'Admin', role: 'admin' }
    };
  },
  methods: {
    logout() {
      localStorage.removeItem('user');
      localStorage.removeItem('loggedIn');
      this.$router.push('/login');
    }
  }
};
</script>

<style scoped>
#layout {
  height: 100vh;
  overflow: hidden;
}

.main-content {
  overflow-y: auto;
  margin-left: 260px; /* Sidebar ki width ke hisaab se */
}

.sidebar.collapsed + .main-content {
  margin-left: 80px;
}
</style>
