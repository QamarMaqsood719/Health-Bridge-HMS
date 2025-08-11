<template>
  <div class="patient-list">
    <h3>All Patients</h3>

    <table v-if="patients.length">
      <thead>
        <tr>
          <th>#</th>
          <th>Name</th>
          <th>Age</th>
          <th>Gender</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(patient, index) in patients" :key="patient.id">
          <td>{{ index + 1 }}</td>
          <td>{{ patient.name }}</td>
          <td>{{ patient.age }}</td>
          <td>{{ patient.gender }}</td>
          <td>
            <button @click="deletePatient(patient.id)">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>

    <p v-else>No patients found.</p>
  </div>
</template>

<script>
export default {
  name: 'PatientList',
  props: {
    reload: {
      type: Number,
      default: 0
    }
  },
  data() {
    return {
      patients: []
    };
  },
  watch: {
    reload() {
      this.loadPatients();
    }
  },
  mounted() {
    this.loadPatients();
  },
  methods: {
    loadPatients() {
      const data = JSON.parse(localStorage.getItem('patients') || '[]');
      this.patients = data;
    },
    deletePatient(id) {
      const confirmed = confirm('Are you sure you want to delete this patient?');
      if (!confirmed) return;

      const updated = this.patients.filter(p => p.id !== id);
      localStorage.setItem('patients', JSON.stringify(updated));
      this.patients = updated;
    }
  }
};
</script>

<style scoped>
.patient-list {
  border: 1px solid #ddd;
  padding: 15px;
  border-radius: 8px;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th, td {
  padding: 8px;
  border: 1px solid #ccc;
  text-align: left;
}

button {
  padding: 5px 10px;
  cursor: pointer;
}
</style>
