<template>
  <div class="page-container">
    <SpinnerPage :loading="isLoading" />

    <div v-if="!isLoading">
      <h2>Patient Management</h2>
      <button @click="toggleForm">
        {{ showForm ? 'Close Form' : 'Add New Patient' }}
      </button>

      <PatientForm v-if="showForm" @submitted="addPatient" />

      <PatientList :patients="patients" />
    </div>
  </div>
</template>

<script>
import SpinnerPage from '../../components/shared/SpinnerPage.vue';
import PatientForm from '../../components/patients/PatientForm.vue';
import PatientList from '../../components/patients/PatientList.vue';

export default {
  name: 'PatientPage',
  components: {
    SpinnerPage,
    PatientForm,
    PatientList
  },
  data() {
    return {
      isLoading: true,
      showForm: false,
      patients: []
    };
  },
  mounted() {
    setTimeout(() => {
      this.isLoading = false;
      // Placeholder patient data
      this.patients = [
        { id: 1, name: 'Ahmed Raza', age: 30, condition: 'Diabetes' },
        { id: 2, name: 'Zara Ali', age: 25, condition: 'Flu' }
      ];
    }, 2000);
  },
  methods: {
    toggleForm() {
      this.showForm = !this.showForm;
    },
    addPatient(newPatient) {
      this.patients.push(newPatient);
      this.showForm = false;
    }
  }
};
</script>

<style scoped>
.page-container {
  padding: 20px;
}

button {
  margin: 10px 0;
  padding: 8px 16px;
  background-color: #2ecc71;
  color: white;
  border: none;
  cursor: pointer;
  border-radius: 4px;
}
</style>
