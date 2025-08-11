<template>
  <div class="container mt-4">
    <h2 class="text-primary mb-4">Appointment #{{ appointment.id }}</h2>

    <SpinnerPage :loading="isLoading" />

    <div v-if="!isLoading && appointment.id" class="card shadow-sm">
      <div class="card-body">
        <p><strong>Patient:</strong> {{ appointment.patient.name }}</p>
        <p><strong>Doctor:</strong> {{ appointment.doctor.name }}</p>
        <p><strong>Date & Time:</strong> {{ appointment.appointment_time || 'N/A' }}</p>


        <p>
          <strong>Status:</strong>
          <span
            :class="[
              'badge',
              appointment.status === 'approved'
                ? 'bg-success'
                : appointment.status === 'rejected'
                ? 'bg-danger'
                : 'bg-warning text-dark'
            ]"
          >
            {{ appointment.status }}
          </span>
        </p>
        <router-link to="/admin/appointments" class="btn btn-secondary mt-3">
          Back to Appointments
        </router-link>
      </div>
    </div>

    <div v-if="!isLoading && !appointment.id" class="alert alert-danger">
      Appointment not found.
    </div>
  </div>
</template>

<script>
import axios from "@/axios";
import SpinnerPage from "@/components/shared/SpinnerPage.vue";

export default {
  name: "AppointmentDetails",
  components: { SpinnerPage },
  data() {
    return {
      appointment: {},
      isLoading: true,
    };
  },
  async mounted() {
    const id = this.$route.params.id;
    try {
      const res = await axios.get(`/appointments/${id}`);
      this.appointment = res.data?.data || {};
    } catch (err) {
      console.error("Error loading appointment:", err);
    } finally {
      this.isLoading = false;
    }
  },
};
</script>
