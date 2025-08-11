<template>
  <div class="page-container">
    <h2 class="mb-4 text-success text-center">All Patients</h2>

    <div v-if="isLoading" class="text-center">
      <p>Loading patients...</p>
    </div>

    <div v-else>
      <button class="btn btn-success mb-3" @click="goToAddPatient">
        + Add New Patient
      </button>

      <table class="table table-bordered table-hover">
        <thead class="thead-dark">
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>DOB</th>
            <th>Gender</th>
            <th>Phone</th>
            <th>Address</th>
            <th>Registered</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="patient in patients" :key="patient.id">
            <td>{{ patient.name }}</td>
            <td>{{ patient.email }}</td>
            <td>{{ formatDate(patient.dob) }}</td>
            <td>{{ patient.gender }}</td>
            <td>{{ patient.phone }}</td>
            <td>{{ patient.address }}</td>
            <td>{{ formatDateTime(patient.created_at) }}</td>
            <td>
              <div class="action-buttons">
                <button
                  class="btn btn-primary btn-sm"
                  @click="openEditModal(patient)"
                  title="Edit"
                >
                  <i class="fas fa-edit"></i>
                </button>
                <button
                  class="btn btn-danger btn-sm"
                  @click="deletePatient(patient)"
                  title="Delete"
                >
                  <i class="fas fa-trash"></i>
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Modal Component Include -->
    <EditPatientModal
      v-if="selectedPatient"
      :patient="selectedPatient"
      @close="selectedPatient = null"
      @updated="handlePatientUpdated"
    />
  </div>
</template>

<script>
import axios from "../../../axios";
import EditPatientModal from "./EditPatientModal.vue"; 

export default {
  name: "AdminPatients",
  components: {
    EditPatientModal,
  },
  data() {
    return {
      isLoading: true,
      patients: [],
      selectedPatient: null,
    };
  },
  mounted() {
    this.fetchPatients();
  },
  methods: {
    async fetchPatients() {
      this.isLoading = true;
      try {
        const response = await axios.get(`/admin/patients`);
        this.patients = response.data.data;
      } catch (error) {
        console.error("Error fetching patients:", error);
      } finally {
        this.isLoading = false;
      }
    },
    goToAddPatient() {
      this.$router.push("/admin/patients/add");
    },
    formatDate(dateStr) {
      return new Date(dateStr).toLocaleDateString();
    },
    formatDateTime(dateTimeStr) {
      return new Date(dateTimeStr).toLocaleString();
    },
    openEditModal(patient) {
      this.selectedPatient = { ...patient }; 
      this.$nextTick(() => {
        window.$("#editPatientModal").modal("show");
      });
    },
    handlePatientUpdated() {
      window.$("#editPatientModal").modal("hide");
      this.selectedPatient = null;
      this.fetchPatients(); 
    },
    deletePatient(patient) {
      if (confirm(`Delete patient ${patient.name}?`)) {
        axios
          .delete(`/admin/patients/${patient.id}`)
          .then(() => {
            alert("Patient deleted successfully");
            this.fetchPatients();
          })
          .catch((error) => {
            console.error("Failed to delete patient:", error);
            alert("Delete failed");
          });
      }
    },
  },
};
</script>

<style>
.action-buttons {
  display: flex;
  gap: 6px;
  flex-direction: row; 
  justify-content: center;
  align-items: center;
}

</style>