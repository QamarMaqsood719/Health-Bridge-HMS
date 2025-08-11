<template>
  <div class="container mt-4">
    <h3 class="mb-4 text-success">Book an Appointment</h3>

    <!-- Loading -->
    <div v-if="isLoading">Loading doctors...</div>

    <!-- Form -->
    <form v-else @submit.prevent="submitAppointment">
      <div class="mb-3">
        <label for="doctor" class="form-label">Select Doctor</label>
        <select v-model="form.doctor_id" id="doctor" class="form-select" required>
          <option disabled value="">Please select</option>
          <option v-for="doc in doctors" :key="doc.id" :value="doc.id">
            {{ doc.name }} ({{ doc.email }})
          </option>
        </select>
      </div>

      <div class="mb-3">
        <label for="appointment_time" class="form-label">Appointment Time</label>
        <input type="datetime-local" id="appointment_time" v-model="form.appointment_time" class="form-control" required>
      </div>

      <div class="mb-3">
        <label for="notes" class="form-label">Notes</label>
        <textarea id="notes" v-model="form.notes" class="form-control" rows="3"></textarea>
      </div>

      <button type="submit" class="btn btn-primary">Submit Appointment</button>
    </form>

    <!-- Success/Error -->
    <div v-if="successMessage" class="alert alert-success mt-3">{{ successMessage }}</div>
    <div v-if="errorMessage" class="alert alert-danger mt-3">{{ errorMessage }}</div>
  </div>
</template>

<script>
import axios from '@/axios';

export default {
  name: 'BookAppointment',
  data() {
    return {
      doctors: [],
      isLoading: true,
      form: {
        doctor_id: '',
        appointment_time: '',
        notes: ''
      },
      successMessage: '',
      errorMessage: ''
    };
  },
  async mounted() {
    await this.fetchDoctors();
  },
  methods: {
    async fetchDoctors() {
      try {
        const res = await axios.get('/patient/doctors');
        if (res.data?.status && Array.isArray(res.data.data)) {
          this.doctors = res.data.data;
        } else {
          this.doctors = [];
        }
      } catch (err) {
        console.error('Error fetching doctors:', err);
        this.errorMessage = 'Failed to load doctors.';
      } finally {
        this.isLoading = false;
      }
    },
    async submitAppointment() {
  try {
    const payload = { ...this.form };
    console.log('Submitting:', payload);
    const res = await axios.post('/patient/appointments', payload);
    if (res.data?.status) {
      this.successMessage = 'Appointment booked successfully!';
      this.errorMessage = '';
      
      // edirect to appointments page after 1 second
      setTimeout(() => {
        this.$router.push('/patient/appointments');
      }, 1000);
      
    } else {
      this.errorMessage = 'Failed to book appointment.';
      this.successMessage = '';
    }
  } catch (err) {
    console.error('Error booking appointment:', err);
    this.errorMessage = 'Something went wrong.';
    this.successMessage = '';
  }
}

  }
};
</script>

<style scoped>
.container {
  max-width: 600px;
}
</style>
