<template>
  <div class="prescriptions-page">
    <!-- Page Header -->
    <div class="mb-4 text-center">
      <h3 class="text-primary fw-bold">My Prescriptions</h3>
      <p class="text-muted">View your active and past prescriptions</p>
    </div>

    <!-- Prescription Table -->
    <div class="card shadow-sm border-0">
      <div class="card-header bg-white">
        <h5 class="mb-0 text-primary">Prescription List</h5>
      </div>
      <div class="card-body p-0">
        <table class="table table-hover mb-0">
          <thead class="table-light">
            <tr>
              <th>Doctor</th>
              <th>Medication</th>
              <th>Date</th>
              <th>Notes</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="presc in prescriptions" :key="presc.id">
              <td>{{ presc.doctor }}</td>
              <td>{{ presc.medication }}</td>
              <td>{{ presc.date }}</td>
              <td>{{ presc.notes }}</td>
              <td>
                <button class="btn btn-sm btn-outline-info" @click="viewDetails(presc)">
                  <i class="fas fa-eye"></i> View
                </button>
              </td>
            </tr>
            <tr v-if="prescriptions.length === 0">
              <td colspan="5" class="text-center text-muted">No prescriptions found.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'PatientPrescriptions',
  data() {
    return {
      prescriptions: [
        {
          id: 1,
          doctor: 'Dr. Sarah Malik',
          medication: 'Paracetamol 500mg',
          date: '2025-07-30',
          notes: 'Take after meals'
        },
        {
          id: 2,
          doctor: 'Dr. Ahmed Raza',
          medication: 'Ibuprofen 400mg',
          date: '2025-07-28',
          notes: 'Twice daily'
        }
      ]
    };
  },
  methods: {
    viewDetails(presc) {
      alert(`Doctor: ${presc.doctor}\nMedication: ${presc.medication}\nDate: ${presc.date}\nNotes: ${presc.notes}`);
    }
  }
};
</script>

<style scoped>
.prescriptions-page {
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

.btn-outline-info {
  font-size: 0.875rem;
  padding: 4px 10px;
}
</style>
