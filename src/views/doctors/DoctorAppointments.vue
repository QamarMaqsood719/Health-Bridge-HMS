<template>
  <div class="container mt-4">
    <h3 class="mb-4 text-primary">My Appointments</h3>

    <!-- Loading -->
    <div v-if="loading">Loading appointments...</div>

    <!-- No Appointments -->
    <div v-else-if="filteredAppointments.length === 0" class="alert alert-warning">
      No appointments found.
    </div>

    <!-- Appointments Table -->
    <table v-else class="table table-hover table-striped">
      <thead>
        <tr>
          <th>#</th>
          <th>Patient</th>
          <th>Email</th>
          <th>Date</th>
          <th>Status</th>
          <th>Notes</th>
          <th>Change Status</th>
          <th>Prescription</th> 
        </tr>
      </thead>
      <tbody>
        <tr v-for="(appt, index) in filteredAppointments" :key="appt.id">
          <td>{{ index + 1 }}</td>
          <td>{{ appt.patient?.name || 'N/A' }}</td>
          <td>{{ appt.patient?.email || 'N/A' }}</td>
          <td>{{ formatDate(appt.appointment_time) }}</td>
          <td>
            <span :class="['badge', getStatusClass(appt.status)]">
              {{ appt.status }}
            </span>
          </td>
          <td>{{ appt.notes || '—' }}</td>
          <td>
            <select
              class="form-select form-select-sm w-auto"
              :value="appt.status === 'pending' ? '' : appt.status"
              @change="(e) => updateStatus(appt, e.target.value)"
            >
              <option disabled value="">Select status</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
          </td>
          
          <td>

  <div class="d-flex gap-2 align-items-center">
    <button
      class="btn btn-sm btn-success"
      @click="openPrescriptionModal(appt)"
    >
      Create Prescription
    </button>

    <router-link
      :to="`/doctor/appointments/${appt.id}/prescription`"
      class="btn btn-sm btn-primary"
    >
      View Prescription
    </router-link>
  </div>

</td>

        </tr>
      </tbody>
    </table>

    <!-- Prescription Modal -->
    <div v-if="showModal" class="modal-backdrop">
      <div class="modal-dialog">
        <div class="modal-content p-3">
          <h5>Create Prescription for Appointment #{{ selectedAppointment.id }}</h5>

          <label>Notes</label>
          <textarea v-model="prescription.notes" class="form-control mb-2" rows="3"></textarea>

          <label>Medications</label>
          <div
            v-for="(med, idx) in prescription.medications"
            :key="idx"
            class="mb-2 d-flex gap-2"
          >
            <input v-model="med.name" placeholder="Name" class="form-control" />
            <input v-model="med.dose" placeholder="Dose" class="form-control" />
            <input v-model="med.duration" placeholder="Duration" class="form-control" />
            <button class="btn btn-danger btn-sm" @click="removeMedication(idx)">X</button>
          </div>

          <button class="btn btn-secondary btn-sm mb-3" @click="addMedication">
            Add Medication
          </button>

          <div class="d-flex justify-content-end gap-2">
            <button class="btn btn-primary" @click="submitPrescription">Submit</button>
            <button class="btn btn-outline-secondary" @click="closeModal">Cancel</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "@/axios";

export default {
  name: "DoctorAppointments",
  data() {
    return {
      loading: true,
      appointments: [],
      user: JSON.parse(localStorage.getItem("user")) || {},
      showModal: false,
      selectedAppointment: null,
      prescription: {
        notes: "",
        medications: [
          { name: "", dose: "", duration: "" }
        ],
      },
    };
  },
  computed: {
    filteredAppointments() {
      return this.appointments.filter(a => a.doctorId === this.user.id);
    },
  },
  async mounted() {
    await this.fetchAppointments();
  },
  methods: {
    async fetchAppointments() {
      this.loading = true;
      try {
        const res = await axios.get('/appointments');
        if (res.data?.status && Array.isArray(res.data.data)) {
          this.appointments = res.data.data;
        } else {
          this.appointments = [];
        }
      } catch (error) {
        console.error("Failed to fetch doctor appointments:", error);
        this.appointments = [];
      } finally {
        this.loading = false;
      }
    },

    async updateStatus(appointment, newStatus) {
      if (newStatus === "pending") return;

      try {
        await axios.patch(`/appointments/${appointment.id}/status`, { status: newStatus });
        appointment.status = newStatus;
        alert("Status updated successfully!");
      } catch (err) {
        console.error("Error updating status:", err.response?.data || err);
        alert("Failed to update status.");
      }
    },

    formatDate(datetime) {
      if (!datetime) return "N/A";
      return new Date(datetime).toLocaleString();
    },

    getStatusClass(status) {
      switch (status) {
        case "approved":
          return "bg-success";
        case "rejected":
          return "bg-danger";
        case "pending":
        default:
          return "bg-warning text-dark";
      }
    },

    // Prescription modal handlers:
    openPrescriptionModal(appt) {
      this.selectedAppointment = appt;
      this.prescription = {
        notes: "",
        medications: [{ name: "", dose: "", duration: "" }],
      };
      this.showModal = true;
    },

    closeModal() {
      this.showModal = false;
      this.selectedAppointment = null;
    },

    addMedication() {
      this.prescription.medications.push({ name: "", dose: "", duration: "" });
    },

    removeMedication(index) {
      this.prescription.medications.splice(index, 1);
    },

    async submitPrescription() {
      if (!this.selectedAppointment) return;

      try {
        await axios.post("/doctor/prescriptions", {
          appointment_id: this.selectedAppointment.id,
          notes: this.prescription.notes,
          medications: this.prescription.medications.filter(m => m.name.trim() !== ""),
        });
        alert("Prescription created successfully!");
        this.closeModal();
      } catch (err) {
        console.error("Failed to create prescription:", err);
        alert("Failed to create prescription.");
      }
    },
  },
};
</script>

<style scoped>
.container {
  background-color: #fff;
  padding: 20px;
  border-radius: 8px;
}

/* Modal styles */
.modal-backdrop {
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  background-color: rgba(0,0,0,0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1050;
}
.modal-dialog {
  background: white;
  border-radius: 6px;
  width: 500px;
  max-width: 90vw;
}
</style>
