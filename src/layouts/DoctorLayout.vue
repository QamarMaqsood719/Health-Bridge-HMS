<template>
  <div class="d-flex" id="layout">
    <!-- Sidebar -->
    <nav class="sidebar bg-light border-end">
      <div class="sidebar-header p-3 text-center border-bottom">
        <i class="fas fa-user-md fa-2x text-success"></i>
        <h5 class="mt-2 mb-0">Doctor Panel</h5>
      </div>
      <ul class="nav flex-column mt-3">
        <li class="nav-item" v-for="link in navLinks" :key="link.path">
          <router-link class="nav-link" :to="link.path">
            <i :class="link.icon + ' me-2 text-secondary'"></i>
            {{ link.name }}
          </router-link>
        </li>
      </ul>
    </nav>

    <!-- Main content area -->
    <div class="main-content flex-grow-1">
      <!-- Header -->
      <header class="header bg-white border-bottom d-flex justify-content-between align-items-center p-3">
        <h5 class="mb-0 text-success">Doctor Panel</h5>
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
export default {
  name: 'DoctorLayout',
  data() {
    return {
      user: JSON.parse(localStorage.getItem('user')) || { name: 'Doctor', role: 'doctor' },
      navLinks: [
        { name: 'Dashboard', path: '/doctor/dashboard', icon: 'fas fa-tachometer-alt' },
        { name: 'Appointments', path: '/doctor/appointments', icon: 'fas fa-calendar-check' },
        { name: 'Prescriptions', path: '/doctor/prescriptions', icon: 'fas fa-notes-medical' },
        { name: 'Patients', path: '/doctor/patients', icon: 'fas fa-user-injured' }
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
}

.sidebar {
  width: 240px;
  min-height: 100vh;
}

.nav-link {
  padding: 12px 20px;
  color: #444;
  font-weight: 500;
}
.nav-link:hover {
  background-color: #e8f5e9;
  color: #2e7d32;
}

.main-content {
  overflow-y: auto;
}
</style>
