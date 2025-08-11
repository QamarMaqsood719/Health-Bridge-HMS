<template>
  <div class="medical-history-page">
    <!-- Page Header -->
    <div class="mb-4 text-center">
      <h3 class="text-primary fw-bold">My Medical History</h3>
      <p class="text-muted">Overview of past treatments and doctor visits</p>
    </div>

    <!-- Add Dummy Record Button for Testing -->
    <div class="text-end mb-3">
      <button class="btn btn-success btn-sm" @click="addDummyRecord">
        <i class="fas fa-plus me-1"></i> Add Test Record
      </button>
    </div>

    <!-- History Table -->
    <div class="card shadow-sm border-0">
      <div class="card-header bg-white">
        <h5 class="mb-0 text-primary">Treatment Records</h5>
      </div>
      <div class="card-body p-0">
        <table class="table table-hover mb-0">
          <thead class="table-light">
            <tr>
              <th>Date</th>
              <th>Doctor</th>
              <th>Diagnosis</th>
              <th>Treatment</th>
              <th>Notes</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="record in historyRecords" :key="record.id">
              <td>{{ record.date }}</td>
              <td>{{ record.doctor }}</td>
              <td>{{ record.diagnosis }}</td>
              <td>{{ record.treatment }}</td>
              <td>{{ record.notes }}</td>
              <td>
                <button
                  class="btn btn-sm btn-outline-primary me-1"
                  @click="openEditModal(record)"
                >
                  <i class="fas fa-edit"></i>
                </button>
                <button
                  class="btn btn-sm btn-outline-danger"
                  @click="deleteRecord(record.id)"
                >
                  <i class="fas fa-trash"></i>
                </button>
              </td>
            </tr>
            <tr v-if="historyRecords.length === 0">
              <td colspan="6" class="text-center text-muted">
                No medical history available.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Edit Modal -->
    <div class="modal fade" id="editModal" tabindex="-1">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Edit Record</h5>
            <button
              type="button"
              class="btn-close"
              data-bs-dismiss="modal"
            ></button>
          </div>
          <div class="modal-body">
            <form @submit.prevent="updateRecord">
              <div class="mb-3">
                <label>Date</label>
                <input
                  type="date"
                  v-model="editRecord.date"
                  class="form-control"
                  required
                />
              </div>
              <div class="mb-3">
                <label>Doctor</label>
                <input
                  type="text"
                  v-model="editRecord.doctor"
                  class="form-control"
                  required
                />
              </div>
              <div class="mb-3">
                <label>Diagnosis</label>
                <input
                  type="text"
                  v-model="editRecord.diagnosis"
                  class="form-control"
                  required
                />
              </div>
              <div class="mb-3">
                <label>Treatment</label>
                <input
                  type="text"
                  v-model="editRecord.treatment"
                  class="form-control"
                  required
                />
              </div>
              <div class="mb-3">
                <label>Notes</label>
                <textarea
                  v-model="editRecord.notes"
                  class="form-control"
                ></textarea>
              </div>
              <div class="text-end">
                <button type="submit" class="btn btn-primary">Update</button>
                <button
                  type="button"
                  class="btn btn-secondary ms-2"
                  data-bs-dismiss="modal"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import bootstrap from "bootstrap";

export default {
  name: "MyMedicalHistory",
  data() {
    return {
      historyRecords: [],
      user: JSON.parse(localStorage.getItem("user")) || {},
      editRecord: {
        id: null,
        date: "",
        doctor: "",
        diagnosis: "",
        treatment: "",
        notes: "",
        userEmail: "",
      },
    };
  },
  created() {
    this.loadHistory();
  },
  methods: {
    loadHistory() {
      const allHistory =
        JSON.parse(localStorage.getItem("medicalHistory")) || [];
      this.historyRecords = allHistory.filter(
        (r) => r.userEmail === this.user.email
      );
    },
    addDummyRecord() {
      const newRecord = {
        id: Date.now(),
        userEmail: this.user.email,
        date: new Date().toISOString().split("T")[0],
        doctor: "Dr. Test Doctor",
        diagnosis: "Test Diagnosis",
        treatment: "Test Treatment",
        notes: "Follow-up required",
      };
      const allHistory =
        JSON.parse(localStorage.getItem("medicalHistory")) || [];
      allHistory.push(newRecord);
      localStorage.setItem("medicalHistory", JSON.stringify(allHistory));
      this.loadHistory();
    },
    deleteRecord(id) {
      let allHistory = JSON.parse(localStorage.getItem("medicalHistory")) || [];
      allHistory = allHistory.filter((r) => r.id !== id);
      localStorage.setItem("medicalHistory", JSON.stringify(allHistory));
      this.loadHistory();
    },
    openEditModal(record) {
      this.editRecord = { ...record }; // copy data
      new bootstrap.Modal(document.getElementById("editModal")).show();
    },
    updateRecord() {
  console.log('Updating record:', this.editRecord); // check in console
  let allHistory = JSON.parse(localStorage.getItem('medicalHistory')) || [];
  const index = allHistory.findIndex(r => r.id === this.editRecord.id);
  if (index !== -1) {
    allHistory[index] = { ...this.editRecord };
    localStorage.setItem('medicalHistory', JSON.stringify(allHistory));
    this.loadHistory();
    bootstrap.Modal.getInstance(document.getElementById('editModal')).hide();
  }
},

  },
};
</script>

<style scoped>
.medical-history-page {
  padding: 24px;
  background-color: #f5f9fc;
  min-height: calc(100vh - 70px);
}
.card-header h5 {
  font-weight: 600;
}
.table th {
  font-weight: 600;
}
</style>
