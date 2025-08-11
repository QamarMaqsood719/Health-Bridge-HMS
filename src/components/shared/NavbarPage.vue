<template>
  <nav :class="['navbar d-flex justify-content-between align-items-center px-4', roleClass]">
    <div class="navbar-left d-flex align-items-center">
      <i class="fas fa-hospital-alt fa-lg text-white me-2"></i>
      <h4 class="mb-0 text-white">HealthBridge</h4>
    </div>

    <div class="navbar-right d-flex align-items-center">
      <span class="text-white me-3">
        Welcome, {{ userName }}
      </span>
      <button @click="logout" class="btn btn-outline-light btn-sm">
        <i class="fas fa-sign-out-alt me-1"></i> Logout
      </button>
    </div>
  </nav>
</template>

<!-- <script>
export default {
  name: 'NavbarPage',
  data() {
    return {
      userName: '',
      role: ''
    };
  },
  mounted() {
    this.loadUser(); // Load initially
  },
  watch: {
    $route() {
      this.loadUser(); // Re-load when route changes
    }
  },
  computed: {
    roleClass() {
      // Role-based color
      switch (this.role) {
        case 'admin': return 'bg-dark';
        case 'doctor': return 'bg-info';
        case 'patient': return 'bg-success';
        default: return 'bg-secondary';
      }
    }
  },
  // created() {
  //   const user = JSON.parse(localStorage.getItem('user'));
  //   this.userName = user?.name || 'User';
  //   this.role = user?.role || 'user';
  // },
  created() {
  const user = JSON.parse(localStorage.getItem('user'));
  this.userName = user?.name || 'User';
},
  methods: {
    logout() {
      localStorage.clear();
      this.$router.push('/register');
    }
  }
};
</script> -->

<script>
export default {
  name: 'NavbarPage',
  data() {
    return {
      userName: 'User'  // Default value
    };
  },
  mounted() {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user && user.name) {
      this.userName = user.name;
      console.log('User name loaded:', this.userName);  // Debug
    } else {
      console.log('No user found in localStorage'); // Debug
    }
  },
  methods: {
    logout() {
      localStorage.clear();
      this.$router.push('/register');
    }
  }
};
</script>


<style scoped>
.navbar {
  height: 60px;
}
h4 {
  color: white;
}
</style>
