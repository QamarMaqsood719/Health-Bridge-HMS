<template>
  <div class="login-container d-flex justify-content-center align-items-center vh-100 overflow-hidden">
    <div v-if="showToast" class="toast-notify alert alert-success" role="alert">
      Welcome {{ userRole }}! You are now logged in.
    </div>

    <div class="card p-4 shadow-lg login-card w-100">
      <div class="text-center mb-4">
        <i class="fas fa-user-md fa-3x text-success mb-2"></i>
        <h2 class="text-success mb-1">Hospital Login</h2>
        <p class="text-muted">Please login to continue</p>
      </div>

      <!-- Login Form -->
      <form v-if="isAdminReady" @submit.prevent="handleLogin" class="mx-auto form-wrapper">

        <!-- Email Input -->
        <div class="input-group mb-3">
          <span class="input-group-text bg-white border-end-0">
            <i class="fas fa-envelope text-dark"></i>
          </span>
          <input
            v-model="email"
            type="email"
            class="form-control form-control-lg border-start-0"
            placeholder="Enter email"
            required
          />
        </div>

        <!-- Password Input -->
        <div class="input-group mb-3">
          <span class="input-group-text bg-white border-end-0">
            <i class="fas fa-lock text-dark"></i>
          </span>
          <input
            v-model="password"
            type="password"
            class="form-control form-control-lg border-start-0"
            placeholder="Enter password"
            required
          />
        </div>

        <!-- Role Select (Styled Like Input) -->
        <div class="input-group mb-3">
          <span class="input-group-text bg-white border-end-0">
            <i class="fas fa-user-tag text-dark"></i>
          </span>
          <select
            v-model="userRole"
            class="form-select form-select-lg border-start-0"
            required
          >
            <option disabled value="">Choose a role</option>
            <option value="admin">Admin</option>
            <option value="doctor">Doctor</option>
            <option value="patient">Patient</option>
          </select>
        </div>

        <!-- Login Button -->
        <button type="submit" class="btn btn-success btn-lg w-100">
          <i class="fas fa-sign-in-alt me-2"></i> Login
        </button>
      </form>

      <p v-if="userRole && userRole !== 'admin'" class="mt-4 text-center text-muted">
        Don't have an account?
        <router-link to="/register" class="text-decoration-none">Register here</router-link>
      </p>
    </div>
  </div>
</template>


<script>
export default {
  name: "LoginPage",
  data() {
    return {
      email: "",
      password: "",
      showToast: false,
      userRole: "",
    };
  },
  computed: {
    isAdminReady() {
      return this.$store.state.isAdminInitialized;
    },
  },
  methods: {
    getRoleColorClass(role) {
      switch (role) {
        case "admin":
          return "text-primary";
        case "doctor":
          return "text-success";
        case "patient":
          return "text-secondary";
        case "receptionist":
          return "text-receptionist";
        case "pharmacist":
          return "text-pharmacist";
        default:
          return "text-muted";
      }
    },
    async handleLogin() {
      try {
        const credentials = {
          email: this.email,
          password: this.password,
        };

        const user = await this.$store.dispatch("login", credentials);

        // Check role from route query (if exists)
        // const roleParam = this.$route.query.role;

        // if (roleParam && user.role !== roleParam) {
        //   alert(`You are not allowed to login as ${roleParam}.`);
        //   return;
        // }

        this.userRole = user.role;
        this.showToast = true;

        console.log("Form email:", this.email);
        console.log("Form password:", this.password);

        setTimeout(() => {
          if (user.role === "admin") {
            this.$router.push("/admin/dashboard");
          } else if (user.role === "doctor") {
            this.$router.push("/doctor/dashboard");
          } else if (user.role === "receptionist") {
            this.$router.push("/receptionist/dashboard");
          } else if (user.role === "pharmacist") {
            this.$router.push("/pharmacist/dashboard");
          } else {
            this.$router.push("/patient/dashboard");
          }
        }, 1000);
      } catch (error) {
        console.error("Login error:", error.message);
        alert(error.message);
      }
    },
  },
  mounted() {
    const roleParam = this.$route.query.role;
    if (roleParam) {
      this.userRole = roleParam;
    }
  },
};
</script>

<style scoped>
.login-container {
  background: linear-gradient(to right, #e8f5e9, #ffffff);
  padding: 20px;
  position: relative;
  overflow: hidden; /* Disable scrolling */
}

.login-card {
  max-width: 500px;
  width: 100%;
  border-radius: 10px;
  background-color: #ffffff;
  border: 1px solid #b0bec5;
}

.input-group-text {
  border: none;
  font-size: 1.2rem;
}

.form-control,
.form-select {
  font-size: 1rem;
  padding: 14px;
  border-radius: 6px;
  width: 100%;
}

.form-wrapper {
  width: 100%;
}

.toast-notify {
  position: absolute;
  top: 20px;
  right: 20px;
  z-index: 9999;
  animation: fadeInOut 2s ease-in-out forwards;
}

@keyframes fadeInOut {
  0% {
    opacity: 0;
    transform: translateY(-20px);
  }
  20% {
    opacity: 1;
    transform: translateY(0);
  }
  80% {
    opacity: 1;
  }
  100% {
    opacity: 0;
  }
}
</style>