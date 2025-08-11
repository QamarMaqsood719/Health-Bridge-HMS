<template>
  <div class="medicine-page">
    <h2>Medicine Management</h2>
    <MedicineForm @medicine-added="reload++" />
    <MedicineList :reload="reload" />
  </div>
</template>

<script>
import MedicineForm from '@/components/medicines/MedicineForm.vue';
import MedicineList from '@/components/medicines/MedicineList.vue';

export default {
  name: 'MedicinePage',
  components: {
    MedicineForm,
    MedicineList
  },
  data() {
    return {
      reload: 0
    };
  }
};
</script>

<style scoped>
.medicine-page {
  padding: 20px;
  background: #f9f9f9;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}
</style>
