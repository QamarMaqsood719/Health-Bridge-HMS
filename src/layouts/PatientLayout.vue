<template>
  <div class="d-flex" id="layout">
    <!-- Sidebar -->
    <nav class="sidebar bg-light border-end">
      <div class="sidebar-header p-3 text-center border-bottom">
        <i class="fas fa-user fa-2x text-primary"></i>
        <h5 class="mt-2 mb-0">Patient Panel</h5>
      </div>
      <ul class="nav flex-column mt-3">
        <li class="nav-item" v-for="link in navLinks" :key="link.path">
          <router-link class="nav-link" :to="link.path" active-class="active">
            <i :class="link.icon + ' me-2 text-secondary'"></i>
            {{ link.name }}
          </router-link>
        </li>
      </ul>
    </nav>

    <!-- Main Content -->
    <div class="main-content flex-grow-1">
      <!-- Header -->
      <header class="header bg-white border-bottom d-flex justify-content-between align-items-center p-3">
        <h5 class="mb-0 text-primary">Patient Panel</h5>
        <div>
          <span class="me-3 text-muted">Welcome, {{ user.name }} ({{ user.role }})</span>
          <button class="btn btn-outline-danger btn-sm" @click="logout">
            <i class="fas fa-sign-out-alt me-1"></i> Logout
          </button>
        </div>
      </header>

      <!-- Dynamic Page Content -->
      <main class="p-4">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script>
export default {
  name: 'PatientLayout',
  data() {
    return {
      user: JSON.parse(localStorage.getItem('user')) || { name: 'Patient', role: 'patient' },
      navLinks: [
        { name: 'Dashboard', path: '/patient/dashboard', icon: 'fas fa-tachometer-alt' },
        { name: 'Appointments', path: '/patient/appointments', icon: 'fas fa-calendar-check' },
        { name: 'Prescriptions', path: '/patient/prescriptions', icon: 'fas fa-file-medical' },
        { name: 'Medical History', path: '/patient/history', icon: 'fas fa-notes-medical' }
      ]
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
  background-color: #f5f9fc;
}

.sidebar {
  width: 240px;
  min-height: 100vh;
  background-color: #ffffff;
  border-right: 1px solid #e0e0e0;
}

.sidebar-header {
  background-color: #e3f2fd;
  border-bottom: 1px solid #ccc;
}

.nav-link {
  padding: 12px 20px;
  color: #34495e;
  font-weight: 500;
  transition: all 0.2s ease;
}

.nav-link:hover,
.nav-link.active {
  background-color: #d0ebff;
  color: #007bff;
  border-left: 4px solid #007bff;
}

.main-content {
  overflow-y: auto;
  background-color: #f5f9fc;
}
</style>
