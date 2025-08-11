<template>
  <div class="page-container">
    <SpinnerPage :loading="isLoading" />

    <div v-if="!isLoading">
      <h2>Doctor Management</h2>
      <button @click="toggleForm">
        {{ showForm ? 'Close Form' : 'Add New Doctor' }}
      </button>

      <DoctorForm v-if="showForm" @submitted="addDoctor" />
      <DoctorList :doctors="doctors" />
    </div>
  </div>
</template>

<script>
import SpinnerPage from '../../components/shared/SpinnerPage.vue';
import DoctorForm from '../../components/doctors/DoctorForm.vue';
import DoctorList from '../../components/doctors/DoctorList.vue';

export default {
  name: 'DoctorPage',
  components: {
    SpinnerPage,
    DoctorForm,
    DoctorList
  },
  data() {
    return {
      isLoading: true,
      showForm: false,
      doctors: []
    };
  },
  mounted() {
    setTimeout(() => {
      this.isLoading = false;
      // Placeholder doctor data
      this.doctors = [
        { id: 1, name: 'Dr. Ayesha Khan', specialty: 'Cardiologist' },
        { id: 2, name: 'Dr. Usman Ali', specialty: 'Dermatologist' }
      ];
    }, 2000);
  },
  methods: {
    toggleForm() {
      this.showForm = !this.showForm;
    },
    addDoctor(newDoctor) {
      this.doctors.push(newDoctor);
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
  background-color: #e67e22;
  color: white;
  border: none;
  cursor: pointer;
  border-radius: 4px;
}
</style>
