<template>
  <div class="toast" v-if="message">
    {{ message }}
  </div>
</template>

<script>
export default {
  name: 'NotificationToast',
  props: {
    message: {
      type: String,
      default: ''
    }
  }
};
</script>

<style scoped>
.toast {
  position: fixed;
  top: 20px;
  right: 20px;
  background: #2ecc71;
  color: white;
  padding: 10px 15px;
  border-radius: 5px;
  box-shadow: 0 2px 6px rgba(0,0,0,0.2);
  z-index: 999;
}
</style>
