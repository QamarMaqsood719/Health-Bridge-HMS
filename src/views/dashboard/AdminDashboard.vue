<template>
  <div class="dashboard-container">
    <div v-if="showToast" class="admin-toast">
      <i class="fas fa-hand-sparkles"></i>
      Welcome to Admin Dashboard
    </div>
    <SpinnerPage :loading="isLoading" />

    <div v-if="!isLoading">
      <!-- <h2 class="dashboard-heading">Welcome to Admin Dashboard</h2> -->
      <div class="dashboard-welcome-card">
        <i class="fas fa-user-shield"></i>
        Welcome to Admin Dashboard
      </div>

      <div class="card-grid">
        <div class="card card-patient" @click="goTo('patients')">
          <i class="fas fa-user-injured icon"></i>
          <h3>Total Patients</h3>
          <p>{{ stats.patients }}</p>
        </div>

        <div class="card card-doctor" @click="goTo('doctors')">
          <i class="fas fa-user-md icon"></i>
          <h3>Total Doctors</h3>
          <p>{{ stats.doctors }}</p>
        </div>

        <div class="card card-appointment" @click="goTo('appointments')">
          <i class="fas fa-calendar-check icon"></i>
          <h3>Appointments Today</h3>
          <p>{{ stats.appointments }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import SpinnerPage from "../../components/shared/SpinnerPage.vue";
import axios from "../../axios";

export default {
  name: "AdminDashboard",
  components: { SpinnerPage },
  data() {
    return {
      isLoading: true,
      showToast: false,
      stats: {
        patients: 0,
        doctors: 0,
        appointments: 0,
      },
    };
  },
  async mounted() {
    try {
      const res = await axios.get("/admin/stats");
      this.stats = res.data?.data || {
        patients: 0,
        doctors: 0,
        appointments: 0,
      };
    } catch (error) {
      console.error("Failed to fetch stats:", error);
      this.stats = { patients: 0, doctors: 0, appointments: 0 };
    } finally {
      this.isLoading = false;

      this.showToast = true;
      setTimeout(() => {
        this.showToast = false;
      }, 4000);
    }
  },
  methods: {
    goTo(section) {
      if (section === "patients") {
        this.$router.push("/admin/patients");
      } else if (section === "doctors") {
        this.$router.push("/admin/doctors");
      } else if (section === "appointments") {
        this.$router.push("/admin/appointments");
      }
    },
  },
};
</script>

<style scoped>
.dashboard-welcome-card {
  background-color: #ffffff;
  border-radius: 12px;
  padding: 20px 30px;
  margin-bottom: 30px;
  text-align: center;
  color: #007bff;
  font-size: 24px;
  font-weight: 600;
  box-shadow: 0 8px 20px rgba(0, 123, 255, 0.1);
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 12px;
  transition: all 0.3s ease;
  border: 1px solid #e0e0e0;
}

.dashboard-welcome-card i {
  font-size: 26px;
}

.dashboard-container {
  padding: 20px;
}

.dashboard-heading {
  font-size: 28px;
  font-weight: bold;
  text-align: center;
  margin-bottom: 30px;
  color: #2d3436;
}

.card-grid {
  display: flex;
  gap: 20px;
  justify-content: center;
  flex-wrap: wrap;
}

.card {
  flex: 1 1 250px;
  padding: 30px 20px;
  background-color: #fff;
  border-radius: 16px;
  color: #2d3436;
  cursor: pointer;
  text-align: center;
  position: relative;
  overflow: hidden;
  transition: transform 0.4s ease, box-shadow 0.4s ease, background 0.3s ease;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.05);
  border: 1px solid #e0e0e0;
}

.card h3 {
  margin-top: 10px;
  font-size: 20px;
  color: #2d3436;
}

.card p {
  font-size: 24px;
  font-weight: bold;
  margin-top: 5px;
  color: #2d3436;
}

.icon {
  font-size: 40px;
  margin-bottom: 10px;
  color: #007bff;
  transition: transform 0.3s ease;
}

.card:hover {
  transform: translateY(-8px) scale(1.02);
  box-shadow: 0 12px 28px rgba(0, 123, 255, 0.15);
  border-color: #007bff;
}

.card:active {
  transform: scale(0.98);
}

.admin-toast {
  background: linear-gradient(135deg, #007bff, #0056b3);
  color: white;
  padding: 14px 24px;
  font-size: 16px;
  font-weight: 500;
  border-radius: 12px;
  box-shadow: 0 6px 18px rgba(0, 123, 255, 0.3);
  position: fixed;
  top: 25px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 9999;
  display: flex;
  align-items: center;
  gap: 12px;
  animation: slideDownFade 0.6s ease-out forwards;
}

.admin-toast i {
  font-size: 20px;
  animation: wave 1.5s infinite;
}

@keyframes slideDownFade {
  from {
    opacity: 0;
    transform: translate(-50%, -20px);
  }
  to {
    opacity: 1;
    transform: translate(-50%, 0);
  }
}

@keyframes wave {
  0% {
    transform: rotate(0deg);
  }
  20% {
    transform: rotate(-10deg);
  }
  40% {
    transform: rotate(10deg);
  }
  60% {
    transform: rotate(-10deg);
  }
  80% {
    transform: rotate(10deg);
  }
  100% {
    transform: rotate(0deg);
  }
}
</style>
