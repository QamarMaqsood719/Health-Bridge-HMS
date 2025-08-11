<template>
  <aside class="sidebar">
    <!-- Sidebar Header -->
    <div class="sidebar-header text-center py-4">
      <i class="fas fa-hospital-alt"></i>
      <h4>{{ roleTitle }}</h4>
    </div>

    <!-- Links -->
    <ul class="nav flex-column flex-grow-1">
      <li v-for="link in links" :key="link.title" class="nav-item">
        <router-link :to="link.path" class="nav-link" active-class="active-link">
          <i :class="link.icon"></i>
          <span>{{ link.title }}</span>
        </router-link>
      </li>
    </ul>
  </aside>
</template>

<script>
export default {
  name: 'SidebarPage',
  data() {
    return {
      role: '',
    };
  },
  computed: {
    roleTitle() {
      switch (this.role) {
        case 'admin': return 'Admin Panel';
        case 'doctor': return 'Doctor Panel';
        case 'patient': return 'Patient Panel';
        default: return 'Dashboard';
      }
    },
    links() {
      if (this.role === 'admin') {
        return [
          { title: 'Dashboard', path: '/admin/dashboard', icon: 'fas fa-tachometer-alt' },
          { title: 'Patients', path: '/admin/patients', icon: 'fas fa-procedures' },
          { title: 'Doctors', path: '/admin/doctors', icon: 'fas fa-user-md' },
          { title: 'Appointments', path: '/admin/appointments', icon: 'fas fa-calendar-check' },
          { title: 'Medicines', path: '/admin/medicines', icon: 'fas fa-pills' },
          { title: 'Billing', path: '/admin/billing', icon: 'fas fa-file-invoice-dollar' }
        ];
      } else if (this.role === 'doctor') {
        return [
          { title: 'Dashboard', path: '/doctor/dashboard', icon: 'fas fa-tachometer-alt' },
          { title: 'My Patients', path: '/doctor/patients', icon: 'fas fa-user-injured' },
          { title: 'Appointments', path: '/doctor/appointments', icon: 'fas fa-calendar-check' },
          { title: 'Prescriptions', path: '/doctor/prescriptions', icon: 'fas fa-prescription-bottle' },
          { title: 'Notifications', path: '/doctor/notifications', icon: 'fas fa-bell' }
        ];
      } else {
        return [
          { title: 'Dashboard', path: '/patient/dashboard', icon: 'fas fa-tachometer-alt' },
          { title: 'My Appointments', path: '/patient/appointments', icon: 'fas fa-calendar' },
          { title: 'My Prescriptions', path: '/patient/prescriptions', icon: 'fas fa-notes-medical' }
        ];
      }
    }
  },
  created() {
    const user = JSON.parse(localStorage.getItem('user'));
    this.role = user?.role || '';
  }
};
</script>

<style scoped>
.sidebar {
  width: 260px;
  background: linear-gradient(180deg, #ffffff 0%, #f9fafb 100%);
  border-right: 1px solid #e5e7eb;
  height: 100vh;
  position: fixed;
  top: 0;
  left: 0;
  display: flex;
  flex-direction: column;
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.04);
  overflow: hidden;
}
.sidebar-header {
  border-bottom: 1px solid #e5e7eb;
  padding: 1.5rem 1rem;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.sidebar-header i {
  font-size: 2rem;
  color: #2563eb;
}
.nav {
  flex-grow: 1;
  padding: 1rem 0;
}
.nav-item {
  margin: 0.25rem 0;
}
.nav-link {
  display: flex;
  align-items: center;
  padding: 0.75rem 1.25rem;
  font-size: 0.95rem;
  font-weight: 500;
  color: #4b5563;
  text-decoration: none;
  transition: all 0.25s ease;
  border-left: 3px solid transparent;
}
.nav-link i {
  font-size: 1.1rem;
  margin-right: 0.75rem;
  width: 20px;
  text-align: center;
  color: #9ca3af;
  transition: color 0.3s ease;
}
.nav-link:hover {
  background: #f3f4f6;
  color: #2563eb;
  border-left-color: #2563eb;
}
.nav-link:hover i {
  color: #2563eb;
}
.active-link {
  background: #eff6ff;
  color: #2563eb !important;
  border-left-color: #2563eb;
  font-weight: 600;
}
.active-link i {
  color: #2563eb;
}
</style>
