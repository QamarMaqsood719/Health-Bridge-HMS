<template>
  <div class="doctor-patients">
    <!-- Page Header -->
    <div class="mb-4 text-center">
      <h2 class="text-success">
        <i class="fas fa-users me-2"></i> My Patients
      </h2>
      <p class="text-muted">List of patients assigned to you</p>
    </div>

    <!-- Patients Table -->
    <div class="card shadow-sm">
      <div class="card-header bg-success text-white">
        <h5 class="mb-0">
          <i class="fas fa-user-injured me-2"></i> Assigned Patients
        </h5>
      </div>
      <div class="card-body p-0">
        <table class="table table-hover table-responsive mb-0">
          <thead class="table-success text-center">
            <tr>
              <th class="text-end">#</th>
              <th class="text-start">Name</th>
              <th class="text-start">Age</th>
              <th class="text-start">Gender</th>
              <th class="text-start">Last Visit</th>
              <th class="text-start">Condition</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(patient, index) in patients" :key="index">
              <td class="text-end fw-bold">{{ index + 1 }}</td>
              <td class="text-start">
                <i class="fas fa-user me-1 text-primary"></i>
                {{ patient.name }}
              </td>
              <td class="text-start">
                <i class="fas fa-hourglass-half me-1 text-warning"></i>
                {{ patient.age }}
              </td>
              <td class="text-start">
                <i class="fas fa-venus-mars me-1 text-info"></i>
                {{ patient.gender }}
              </td>
              <td class="text-start">
                <i class="fas fa-calendar-check me-1 text-dark"></i>
                {{ patient.lastVisit }}
              </td>
              <td class="text-start">
                <i class="fas fa-notes-medical me-1 text-success"></i>
                {{ patient.condition }}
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
  name: 'DoctorPatients',
  data() {
    return {
      patients: [
        { name: 'Ali Khan', age: 35, gender: 'Male', lastVisit: '2025-07-30', condition: 'Diabetes' },
        { name: 'Sara Malik', age: 29, gender: 'Female', lastVisit: '2025-07-28', condition: 'Flu' }
      ]
    };
  }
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