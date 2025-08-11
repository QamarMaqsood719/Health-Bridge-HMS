<template>
  <div class="register-container d-flex justify-content-center align-items-center vh-100 overflow-hidden">
    <div v-if="showToast" class="toast-notify alert alert-success" role="alert">
      Registration successful! You can now login.
    </div>

    <div class="card p-4 shadow-lg register-card w-100">
      <div class="text-center mb-3">
        <i class="fas fa-user-plus fa-2x text-primary mb-1"></i>
        <h3 class="text-primary mb-0">Register Account</h3>
        <p class="text-muted small">Fill in your details below</p>
      </div>

      <form @submit.prevent="handleRegister" class="mx-auto form-wrapper">
        <!-- Name Input -->
        <div class="input-group mb-3">
          <span class="input-group-text bg-white border-end-0">
            <i class="fas fa-user text-dark"></i>
          </span>
          <input
            v-model="name"
            type="text"
            class="form-control form-control-lg border-start-0"
            placeholder="Enter name"
            required
          />
        </div>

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

        <!-- Role Select Input with Icon -->
        <div v-if="!isAdminRoute" class="input-group mb-3">
          <span class="input-group-text bg-white border-end-0">
            <i class="fas fa-user-tag text-dark"></i>
          </span>
          <select
            v-model="selectedRole"
            class="form-select form-select-lg border-start-0"
            required
          >
            <option disabled value="">Choose a role</option>
            <option value="doctor">Doctor</option>
            <option value="patient">Patient</option>
          </select>
        </div>

        <!-- Register Button -->
        <button type="submit" class="btn btn-primary btn-lg w-100">
          <i class="fas fa-user-plus me-2"></i> Register
        </button>
      </form>

      <p class="mt-3 text-center text-muted small">
        Already have an account?
        <router-link to="/login" class="text-decoration-none">Login here</router-link>
      </p>
    </div>
  </div>
</template>



<script>
export default {
  name: "RegisterPage",
  data() {
    return {
      name: "",
      email: "",
      password: "",
      selectedRole: "",
      isAdminRoute: false,
      showToast: false,
    };
  },
  methods: {
    async handleRegister() {
      try {
        const roleToRegister = this.isAdminRoute ? "admin" : this.selectedRole;

        const userData = {
          name: this.name,
          email: this.email,
          password: this.password,
          role: roleToRegister,
        };

        await this.$store.dispatch("register", userData);
        this.showToast = true;

        setTimeout(() => {
          this.$router.push("/login");
        }, 1500);
      } catch (error) {
        console.error("Registration error:", error.message);
        alert(error.message);
      }
    },
  },
  mounted() {
    const roleParam = this.$route.query.role;
    if (roleParam === "admin") {
      this.isAdminRoute = true;
      this.selectedRole = "admin";
    }
  },
};
</script>


<style scoped>
.register-container {
  background: linear-gradient(to right, #e3f2fd, #ffffff);
  padding: 20px;
  position: relative;
  overflow: hidden; /* Disable scrolling */
}

.register-card {
  max-width: 500px;
  width: 100%;
  border-radius: 10px;
  background-color: #ffffff;
  border: 1px solid #90caf9;
}

.input-group-text {
  border: none;
  font-size: 1.1rem;
  padding: 12px 14px;
}

.form-control,
.form-select {
  font-size: 1rem;
  padding: 12px;
  border-radius: 6px;
  width: 100%;
}

h3 {
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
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
