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

    <!-- Prescriptions Table -->
    <div class="card shadow-sm">
      <div class="card-header bg-success text-white d-flex justify-content-between align-items-center">
        <h5 class="mb-0">
          <i class="fas fa-file-medical me-2"></i> Recent Prescriptions
        </h5>
      </div>
      <div class="card-body p-0">
        <table class="table table-hover table-responsive mb-0">
          <thead class="table-success text-center">
            <tr>
              <th class="text-end">#</th>
              <th class="text-start">Patient</th>
              <th class="text-start">Date</th>
              <th class="text-start">Medicines</th>
              <th class="text-start">Notes</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(prescription, index) in prescriptions" :key="index">
              <td class="text-end fw-bold">{{ index + 1 }}</td>
              <td class="text-start">
                <i class="fas fa-user-injured me-1 text-primary"></i>
                {{ prescription.patient }}
              </td>
              <td class="text-start">
                <i class="fas fa-calendar-alt me-1 text-dark"></i>
                {{ prescription.date }}
              </td>
              <td class="text-start">
                <ul class="list-unstyled mb-0">
                  <li v-for="(med, i) in prescription.medicines" :key="i">
                    <i class="fas fa-capsules me-1 text-success"></i>{{ med }}
                  </li>
                </ul>
              </td>
              <td class="text-start">
                <i class="fas fa-notes-medical me-1 text-info"></i>
                {{ prescription.notes }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'DoctorPrescriptions',
  data() {
    return {
      prescriptions: [
        {
          patient: 'Ali Khan',
          date: '2025-08-01',
          medicines: ['Paracetamol', 'Cough Syrup'],
          notes: 'Take after meals'
        },
        {
          patient: 'Sara Malik',
          date: '2025-07-30',
          medicines: ['Antibiotic', 'Painkiller'],
          notes: 'Complete 5-day course'
        }
      ]
    };
  }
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
}

.table td i {
  width: 18px;
}
</style>
