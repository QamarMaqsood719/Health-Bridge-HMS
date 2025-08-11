<template>
  <div class="container mt-4">
    <h3 class="mb-4 text-success">My Appointments</h3>

    <!-- Book Button -->
    <router-link to="/patient/book" class="btn btn-success mb-3">
      Book Appointment
    </router-link>

    <!-- Loading -->
    <div v-if="isLoading">Loading appointments...</div>

    <!-- No Appointments -->
    <div v-else-if="appointments.length === 0" class="alert alert-warning">
      No appointments found.
    </div>

    <!-- Appointments Table -->
    <table v-else class="table table-striped">
      <thead>
        <tr>
          <th>#</th>
          <th>Doctor</th>
          <th>Email</th>
          <th>Date</th>
          <th>Notes</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
  <tr v-for="(appt, index) in appointments" :key="appt.id">
    <td>{{ index + 1 }}</td>
    <td>{{ appt.doctor?.name || 'N/A' }}</td>
    <td>{{ appt.doctor?.email || 'N/A' }}</td>
    <td>{{ formatDate(appt.appointment_time) }}</td>
    <td>{{ appt.notes || '—' }}</td> <!-- Notes here -->
    <td>
      <span :class="[
        'badge',
        appt.status === 'approved' ? 'bg-success' :
        appt.status === 'rejected' ? 'bg-danger' :
        'bg-warning text-dark'
      ]">
        {{ appt.status }}
      </span>
    </td>
  </tr>
</tbody>

    </table>
  </div>
</template>


<script>
import axios from "@/axios";

export default {
  name: "PatientAppointments",
  data() {
    return {
      appointments: [],
      isLoading: true,
    };
  },
//   async mounted() {
//     await this.fetchAppointments();
//   },
async mounted() {
//   alert("Mounted PatientAppointments");
  console.log("Component mounted...");
  await this.fetchAppointments();
},
  methods: {
    async fetchAppointments() {
  this.isLoading = true;
  console.log("Attempting to fetch appointments..."); // <-- Add this

  try {
    const res = await axios.get('/appointments');
    console.log("Response received:", res); // <-- Add this

    if (res.data?.status && Array.isArray(res.data.data)) {
      this.appointments = res.data.data;
    } else {
      this.appointments = [];
    }
  } catch (error) {
    console.error("Error fetching appointments:", error); // <-- Add this
    this.appointments = [];
  } finally {
    this.isLoading = false;
  }
},
    formatDate(datetime) {
      if (!datetime) return "N/A";
      const options = {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      };
      return new Date(datetime).toLocaleString(undefined, options);
    }
  }
};
</script>
