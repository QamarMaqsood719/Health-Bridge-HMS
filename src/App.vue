<template>
  <div id="app">
    <router-view /> <!-- Yeh zaroor hona chahiye -->
  </div>
</template>

<script>
export default {
  name: 'App',
  created() {
    this.$store.dispatch('initializeAdmin'); 
  }
};
</script>
