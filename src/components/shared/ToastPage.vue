<template>
  <div
    v-if="visible"
    class="toast show position-fixed top-0 end-0 m-3 bg-success text-white"
    style="z-index: 9999; min-width: 250px;"
  >
    <div class="toast-header bg-success text-white">
      <strong class="me-auto">{{ title }}</strong>
      <button type="button" class="btn-close" @click="visible = false"></button>
    </div>
    <div class="toast-body">
      {{ message }}
    </div>
  </div>
</template>

<script>
export default {
  props: ['title', 'message'],
  data() {
    return { visible: true };
  },
  mounted() {
    setTimeout(() => {
      this.visible = false;
    }, 2500); // Hide after 2.5 seconds
  }
};
</script>
