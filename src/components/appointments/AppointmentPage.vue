<template>
  <div class="appointment-page">
    <h2>Appointment Management</h2>
    <AppointmentRequest @appointment-added="reload++" />
    <AppointmentStatus :reload="reload" />
  </div>
</template>

<script>
import AppointmentRequest from '@/components/appointments/AppointmentRequest.vue';
import AppointmentStatus from '@/components/appointments/AppointmentStatus.vue';

export default {
  name: 'AppointmentPage',
  components: {
    AppointmentRequest,
    AppointmentStatus
  },
  data() {
    return {
      reload: 0
    };
  }
};
</script>

<style scoped>
.appointment-page {
  padding: 20px;
  background: #f9f9f9;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}
</style>
