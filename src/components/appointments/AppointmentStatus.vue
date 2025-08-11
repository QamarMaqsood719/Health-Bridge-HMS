<template>
  <div class="appointment-status">
    <h3>All Appointments</h3>

    <table v-if="appointments.length">
      <thead>
        <tr>
          <th>#</th>
          <th>Patient</th>
          <th>Doctor</th>
          <th>Date</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(appt, index) in appointments" :key="appt.id">
          <td>{{ index + 1 }}</td>
          <td>{{ appt.patientName }}</td>
          <td>{{ appt.doctorName }}</td>
          <td>{{ appt.date }}</td>
          <td>{{ appt.status }}</td>
        </tr>
      </tbody>
    </table>

    <p v-else>No appointments found.</p>
  </div>
</template>

<script>
export default {
  name: 'AppointmentStatus',
  props: {
    reload: {
      type: Number,
      default: 0
    }
  },
  data() {
    return {
      appointments: []
    };
  },
  watch: {
    reload() {
      this.loadAppointments();
    }
  },
  mounted() {
    this.loadAppointments();
  },
  methods: {
    loadAppointments() {
      const data = JSON.parse(localStorage.getItem('appointments') || '[]');
      this.appointments = data;
    }
  }
};
</script>

<style scoped>
.appointment-status {
  border: 1px solid #ddd;
  padding: 15px;
  border-radius: 8px;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th, td {
  padding: 8px;
  border: 1px solid #ccc;
  text-align: left;
}
</style>
