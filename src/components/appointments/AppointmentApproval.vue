<template>
  <div class="approval-panel">
    <h3>Appointment Approval Panel</h3>

    <table v-if="pendingAppointments.length">
      <thead>
        <tr>
          <th>#</th>
          <th>Patient</th>
          <th>Doctor</th>
          <th>Date</th>
          <th>Time</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(appt, index) in pendingAppointments" :key="appt.id">
          <td>{{ index + 1 }}</td>
          <td>{{ appt.patientName }}</td>
          <td>{{ appt.doctorName }}</td>
          <td>{{ appt.date }}</td>
          <td>{{ appt.time }}</td>
          <td>
            <button @click="approve(appt.id)">Approve</button>
            <button @click="reject(appt.id)">Reject</button>
          </td>
        </tr>
      </tbody>
    </table>

    <p v-else>No pending appointments.</p>
  </div>
</template>

<script>
export default {
  name: 'AppointmentApproval',
  data() {
    return {
      pendingAppointments: []
    };
  },
  mounted() {
    this.loadAppointments();
  },
  methods: {
    loadAppointments() {
      const data = JSON.parse(localStorage.getItem('appointments') || '[]');
      this.pendingAppointments = data.filter(a => a.status === 'pending');
    },
    updateStatus(id, newStatus) {
      const all = JSON.parse(localStorage.getItem('appointments') || '[]');
      const index = all.findIndex(a => a.id === id);
      if (index !== -1) {
        all[index].status = newStatus;
        localStorage.setItem('appointments', JSON.stringify(all));
        this.loadAppointments(); // refresh
      }
    },
    approve(id) {
      this.updateStatus(id, 'approved');
    },
    reject(id) {
      this.updateStatus(id, 'rejected');
    }
  }
};
</script>

<style scoped>
.approval-panel {
  border: 1px solid #ddd;
  padding: 15px;
  border-radius: 8px;
  margin-top: 20px;
}

table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 10px;
}

th, td {
  padding: 8px;
  border: 1px solid #ccc;
}

button {
  margin: 0 5px;
  padding: 5px 10px;
  cursor: pointer;
}
</style>
