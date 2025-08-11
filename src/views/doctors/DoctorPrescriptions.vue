<template>
  <div class="doctor-prescriptions">
    <!-- Page Heading -->
    <div class="mb-4 text-center">
      <h2 class="text-success">
        <i class="fas fa-prescription-bottle-alt me-2"></i>
        Prescriptions Issued
      </h2>
      <p class="text-muted">View and manage all prescriptions</p>
    </div>

    <!-- Loading Spinner -->
    <div v-if="isLoading" class="text-center py-4">
      <i class="fas fa-spinner fa-spin fa-2x text-success"></i>
    </div>

    <!-- Empty State -->
    <div v-else-if="prescriptions.length === 0" class="alert alert-warning text-center">
      No prescriptions found.
    </div>

    <!-- Prescriptions Table -->
    <div v-else class="card shadow-sm">
      <div class="card-header bg-success text-white">
        <h5 class="mb-0">
          <i class="fas fa-file-medical me-2"></i> Recent Prescriptions
        </h5>
      </div>
      <div class="card-body p-0">
        <table class="table table-hover table-responsive mb-0">
          <thead class="table-success text-center">
            <tr>
              <th>#</th>
              <th>Patient</th>
              <th>Date</th>
              <th>Medicines</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
  <tr v-for="(p, index) in prescriptions" :key="p.id">
    <td class="text-center fw-bold">{{ index + 1 }}</td>
    <td>{{ p.patient?.name || "N/A" }}</td>
    <td>{{ formatDate(p.created_at) }}</td>
    <td>
      <ul class="mb-0 ps-3">
        <li v-for="(m, i) in p.medications" :key="i">
          {{ m.name }} — {{ m.dose }} — {{ m.duration }}
        </li>
      </ul>
    </td>
    <td>{{ p.notes || "—" }}</td>
  </tr>
</tbody>

        </table>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "@/axios";

export default {
  name: "DoctorPrescriptions",
  props: ["id"],
  data() {
    return {
      prescriptions: [],
      isLoading: false,
    };
  },
  async mounted() {
  this.isLoading = true;
  try {
    const appointmentId = this.$route.params.id;

    // Get prescription data
    const presRes = await axios.get(`/doctor/prescription/appointments/${appointmentId}`);
    const prescriptionData = presRes.data?.data;

    // Get appointment data to get patient info
    const apptRes = await axios.get(`/appointments/${appointmentId}`);
    const appointmentData = apptRes.data?.data;

    if (prescriptionData) {
      // Attach patient info from appointment to prescription data
      prescriptionData.patient = appointmentData?.patient || null;

      this.prescriptions = [prescriptionData];
    } else {
      this.prescriptions = [];
    }
  } catch (err) {
    console.error("Error fetching data:", err);
    this.prescriptions = [];
  } finally {
    this.isLoading = false;
  }
},


  methods: {
    formatDate(date) {
      return date ? new Date(date).toLocaleDateString() : "N/A";
    },
  },
};
</script>

<style scoped>
.doctor-prescriptions {
  padding: 20px;
  background-color: #f1f8f9;
  min-height: calc(100vh - 70px);
  border-radius: 8px;
}
.card {
  border: none;
  border-radius: 8px;
  overflow: hidden;
}

.table th,
.table td {
  vertical-align: middle;
  padding: 8px 12px;
  text-align: center;
  word-break: break-word;
}

/* Medicines and Notes columns left aligned */
.table th:nth-child(4),
.table td:nth-child(4),
.table th:nth-child(5),
.table td:nth-child(5) {
  text-align: left;
}
</style>
