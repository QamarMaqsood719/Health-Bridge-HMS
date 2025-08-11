<template>
  <div class="appointment-request">
    <h3>Book Appointment</h3>
    <form @submit.prevent="bookAppointment">
      <input v-model="patientName" type="text" placeholder="Patient Name" required />
      <input v-model="doctorName" type="text" placeholder="Doctor Name" required />
      <input v-model="date" type="date" required />

      <button type="submit">Book</button>
    </form>
  </div>
</template>

<script>
export default {
  name: 'AppointmentRequest',
  data() {
    return {
      patientName: '',
      doctorName: '',
      date: ''
    };
  },
  methods: {
    bookAppointment() {
      const appointment = {
        id: Date.now(),
        patientName: this.patientName,
        doctorName: this.doctorName,
        date: this.date,
        status: 'Pending'
      };

      const appointments = JSON.parse(localStorage.getItem('appointments') || '[]');
      appointments.push(appointment);
      localStorage.setItem('appointments', JSON.stringify(appointments));

      this.patientName = '';
      this.doctorName = '';
      this.date = '';

      this.$emit('appointment-added');
    }
  }
};
</script>

<style scoped>
.appointment-request {
  border: 1px solid #ddd;
  padding: 15px;
  margin-bottom: 20px;
  border-radius: 8px;
}

input {
  width: 100%;
  margin: 8px 0;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

button {
  padding: 8px 12px;
  cursor: pointer;
}
</style>
