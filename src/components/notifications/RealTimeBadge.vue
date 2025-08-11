<template>
  <div class="real-time-badge">
    <span class="badge" v-if="newAlertCount > 0">
      {{ newAlertCount }} New Alerts
    </span>
    <p v-else>No new alerts</p>
  </div>
</template>

<script>
export default {
  name: 'RealTimeBadge',
  data() {
    return {
      newAlertCount: 0 // Later this will come via real-time updates (e.g., Pusher)
    };
  },
  mounted() {
    // Simulate real-time alert (for now)
    setTimeout(() => {
      this.newAlertCount = 3;
    }, 2000);
  }
};
</script>

<style scoped>
.real-time-badge {
  margin-top: 20px;
}

.badge {
  background-color: #e74c3c;
  color: white;
  padding: 5px 10px;
  border-radius: 20px;
  font-weight: bold;
}
</style>
