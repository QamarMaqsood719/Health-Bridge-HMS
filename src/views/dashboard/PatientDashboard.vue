<template>
  <div class="patient-dashboard">
    <!-- Welcome Header -->
    <div class="mb-4 text-center">
      <h2 class="text-success">Welcome, {{ user.name }}</h2>
      <p class="text-muted">You are logged in as <strong>{{ user.role }}</strong></p>
    </div>

    <!-- Summary Cards with Navigation -->
    <div class="row g-4">
      <div
        class="col-md-4"
        v-for="card in summaryCards"
        :key="card.title"
      >
        <div
          class="card shadow-sm border-0 h-100 card-hover"
          @click="navigate(card.path)"
        >
          <div class="card-body d-flex align-items-center">
            <div class="icon-wrapper bg-light rounded-circle p-3 me-3">
              <i :class="card.icon + ' fa-2x text-success'"></i>
            </div>
            <div>
              <h5 class="card-title mb-1">{{ card.title }}</h5>
              <p class="card-text text-muted">{{ card.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'PatientDashboard',
  data() {
    return {
      user: JSON.parse(localStorage.getItem('user')) || { name: 'Patient', role: 'patient' },
      summaryCards: [
        {
          title: 'My Appointments',
          description: 'View and book appointments',
          icon: 'fas fa-calendar-check',
          path: '/patient/appointments'
        },
        {
          title: 'Prescriptions',
          description: 'Your medications and advice',
          icon: 'fas fa-prescription-bottle-alt',
          path: '/patient/prescriptions'
        },
        {
          title: 'Medical History',
          description: 'Previous visits and records',
          icon: 'fas fa-notes-medical',
          path: '/patient/history'
        }
      ]
    };
  },
  methods: {
    navigate(path) {
      if (this.$route.path !== path) {
        this.$router.push(path);
      }
    }
  }
};
</script>

<style scoped>
.patient-dashboard {
  padding: 24px;
  background-color: #f3f9f4;
  min-height: calc(100vh - 70px);
}

.icon-wrapper {
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #e8f5e9;
  transition: background-color 0.3s;
}

.card-title {
  font-size: 1rem;
  font-weight: 600;
}

.card-hover {
  cursor: pointer;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.card-hover:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
}
</style>
