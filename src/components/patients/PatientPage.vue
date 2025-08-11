<template>
  <div class="patient-page">
    <h2>Patient Management</h2>
    
    <div class="patient-content">
      <!-- Patient Form on the left -->
      <PatientForm @patient-added="refreshList" />

      <!-- Patient List on the right -->
      <PatientList :reload="reloadKey" />
    </div>
  </div>
</template>

<script>
import PatientForm from '@/components/patients/PatientForm.vue';
import PatientList from '@/components/patients/PatientList.vue';

export default {
  name: 'PatientPage',
  components: {
    PatientForm,
    PatientList
  },
  data() {
    return {
      reloadKey: 0 // To force reload list when form submits
    };
  },
  methods: {
    refreshList() {
      // This will cause PatientList to reload
      this.reloadKey += 1;
    }
  }
};
</script>

<style scoped>
.patient-page {
  padding: 20px;
}

.patient-content {
  display: flex;
  gap: 20px;
  margin-top: 20px;
}

.patient-content > * {
  flex: 1;
}
</style>
