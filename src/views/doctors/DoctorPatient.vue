<template>
  <div class="doctor-patients">
    <h2 class="text-success text-center mb-4">
      <i class="fas fa-users me-2"></i> My Patients
    </h2>

    <!-- Loading Spinner -->
    <div v-if="isLoading" class="text-center py-4">
      <i class="fas fa-spinner fa-spin fa-2x text-success"></i>
    </div>

    <!-- Empty State -->
    <div v-else-if="patients.length === 0" class="alert alert-warning text-center">
      No patients found.
    </div>

    <!-- Patients Table -->
    <div v-else class="card shadow-sm">
      <div class="card-header bg-success text-white">
        <h5 class="mb-0"><i class="fas fa-list me-2"></i> Patient List</h5>
      </div>
      <div class="card-body p-0">
        <table class="table table-hover mb-0">
          <thead class="table-success text-center">
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Age</th>
              <th>Gender</th>
              <th>Contact</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(p, index) in patients" :key="p.id">
              <td class="text-center fw-bold">{{ index + 1 }}</td>
              <td>{{ p.name }}</td>
              <td>{{ p.age || 'N/A' }}</td>
              <td>{{ p.gender || 'N/A' }}</td>
              <td>{{ p.phone || 'N/A' }}</td>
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
  name: "DoctorPatients",
  data() {
    return {
      patients: [],
      isLoading: false,
    };
  },
  async mounted() {
    this.isLoading = true;
    try {
      const res = await axios.get("/admin/patients"); // backend endpoint
      this.patients = res.data?.data || [];
    } catch (err) {
      console.error("Error fetching patients:", err);
    } finally {
      this.isLoading = false;
    }
  },
};
</script>

<style scoped>
.doctor-patients {
  padding: 20px;
  background-color: #f1f8f9;
  min-height: calc(100vh - 70px);
  border-radius: 8px;
}
.card {
  border: none;
  border-radius: 8px;
}
</style>
