<template>
  <div class="container mt-4">
    <h2 class="mb-4 text-primary fw-bold">All Appointments</h2>

    <SpinnerPage :loading="isLoading" />

    <div
      v-if="!isLoading && appointments.length"
      class="table-responsive shadow-sm rounded"
    >
      <table class="table table-hover align-middle border table-striped">
        <thead class="table-light">
          <tr>
            <th scope="col">#ID</th>
            <th scope="col">Patient</th>
            <th scope="col">Doctor</th>
            <th scope="col">Date</th>
            <th scope="col">Status</th>
            <th scope="col">Change Status</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>

        <!-- Replace this tbody -->
        <tbody>
          <tr v-for="appointment in appointments" :key="appointment.id">
            <th scope="row">{{ appointment.id }}</th>
            <td class="fw-medium">{{ appointment.patient.name }}</td>
            <td>{{ appointment.doctor.name }}</td>
            <td>{{ appointment.appointment_time || "N/A" }}</td>

            <td>
              <span
                :class="[
                  'badge',
                  appointment.status === 'approved'
                    ? 'bg-success'
                    : appointment.status === 'rejected'
                    ? 'bg-danger'
                    : 'bg-warning text-dark',
                ]"
              >
                {{ appointment.status }}
              </span>
            </td>
            <td>
              <select
                class="form-select form-select-sm w-auto"
                :value="appointment.status"
                @change="(e) => updateStatus(appointment, e.target.value)"
              >
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
              </select>
            </td>

            <!-- NEW: View Button -->
            <!-- Actions column me View button k sath delete button bhi add karen -->
<td>
  <router-link
    :to="`/admin/appointments/${appointment.id}`"
    class="btn btn-sm btn-outline-primary me-1"
  >
    View
  </router-link>

  <!-- Delete Button -->
  <button
    class="btn btn-sm btn-outline-danger"
    @click="deleteAppointment(appointment.id)"
  >
    Delete
  </button>
</td>


          </tr>
        </tbody>
      </table>
    </div>

    <div
      v-if="!isLoading && appointments.length === 0"
      class="alert alert-warning mt-4"
    >
      No appointments found.
    </div>
  </div>
</template>

<script>
import axios from "@/axios";
import SpinnerPage from "@/components/shared/SpinnerPage.vue";

export default {
  name: "AdminAppointments",
  components: { SpinnerPage },
  data() {
    return {
      isLoading: true,
      appointments: [],
    };
  },
  async mounted() {
    try {
      const res = await axios.get("/appointments");
      console.log("API Response:", res.data);
      this.appointments = res.data?.data || [];
    } catch (err) {
      console.error("Error fetching appointments:", err);
    } finally {
      this.isLoading = false;
    }
  },

  methods: {
  async updateStatus(appointment, newStatus) {
    if (newStatus === "pending") {
      return;
    }
    try {
      await axios.patch(`/appointments/${appointment.id}/status`, {
        status: newStatus,
      });
      appointment.status = newStatus;
      alert("Status updated!");
    } catch (err) {
      console.error("Failed to update status:", err.response?.data || err);
      alert("Failed to update status.");
    }
  },

  async deleteAppointment(id) {
    if (!confirm("Are you sure you want to delete this appointment?")) return;

    try {
      // Delete API call
      await axios.delete(`/admin/appointments/${id}`);

      alert("Appointment deleted successfully!");

      // UI se appointment hata den
      this.appointments = this.appointments.filter(a => a.id !== id);
    } catch (error) {
      console.error("Failed to delete appointment:", error.response || error);
      alert("Failed to delete appointment.");
    }
  },
}

};
</script>
