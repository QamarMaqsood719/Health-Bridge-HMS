<template>
  <div class="doctor-dashboard">
    <!-- Welcome Section -->
    <div class="mb-4 text-center">
      <h2 class="text-info">Welcome, {{ user.name }}</h2>
      <p class="text-muted">
        You are logged in as <strong>{{ user.role }}</strong>
      </p>
    </div>

    <!-- Dashboard Cards -->
    <div class="row g-4">
      <div class="col-md-3" v-for="card in summaryCards" :key="card.title">
        <div
          class="card dashboard-card shadow h-100 border-0"
          @click="navigateTo(card.route)"
        >
          <div
            class="card-body text-center d-flex flex-column justify-content-center align-items-center"
          >
            <div class="icon-wrapper mb-3">
              <i :class="card.icon + ' fa-2x text-white'"></i>
            </div>
            <h5 class="card-title text-info">{{ card.title }}</h5>
            <p class="card-text text-muted">{{ card.description }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "DoctorDashboard",
  data() {
    return {
      user: JSON.parse(localStorage.getItem("user")) || {
        id: 'doc123',
        name: "Doctor",
        role: "doctor",
      },
      summaryCards: [
        {
          title: "My Patients",
          description: "Assigned patient list",
          icon: "fas fa-user-injured",
          route: "/doctor/patients",
        },
        {
          title: "Appointments",
          description: "Loading...",
          icon: "fas fa-calendar-check",
          route: "/doctor/appointments",
        },
        {
          title: "Prescriptions",
          description: "Issued medicines",
          icon: "fas fa-prescription-bottle",
          route: "/doctor/prescriptions",
        },
        {
          title: "Notifications",
          description: "Alerts & updates",
          icon: "fas fa-bell",
          route: "/doctor/notifications",
        },
      ],
    };
  },
  mounted() {
    const allAppointments = JSON.parse(localStorage.getItem('allAppointments')) || [];
    const currentDoctorId = this.user.id;
    const myAppointments = allAppointments.filter(a => a.doctorId === currentDoctorId);

    this.summaryCards = this.summaryCards.map(card => {
      if (card.title === 'Appointments') {
        return {
          ...card,
          description: `${myAppointments.length} scheduled`
        };
      }
      return card;
    });
  },
  methods: {
    navigateTo(path) {
      if (this.$route.path !== path) {
        this.$router.push(path);
      }
    },
  },
};
</script>

<style scoped>
.doctor-dashboard {
  padding: 20px;
  min-height: calc(100vh - 70px);
  background-color: #f1f8f9;
}

.dashboard-card {
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
}

.dashboard-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.1);
}

.icon-wrapper {
  width: 70px;
  height: 70px;
  border-radius: 50%;
  background-color: #00acc1;
  display: flex;
  align-items: center;
  justify-content: center;
}

.card-title {
  font-size: 1.1rem;
  font-weight: 600;
}
</style>
