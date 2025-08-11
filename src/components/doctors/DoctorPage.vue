<template>
  <div class="doctor-page">
    <h2>Doctor Management</h2>
    <DoctorForm @doctor-added="reload++" />
    <DoctorList :reload="reload" />
  </div>
</template>

<script>
import DoctorForm from '@/components/doctors/DoctorForm.vue';
import DoctorList from '@/components/doctors/DoctorList.vue';

export default {
  name: 'DoctorPage',
  components: {
    DoctorForm,
    DoctorList
  },
  data() {
    return {
      reload: 0 // to trigger list refresh after form submission
    };
  }
};
</script>

<style scoped>
.doctor-page {
  padding: 20px;
  background: #f9f9f9;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}
</style>
