<template>
  <div class="medicine-form">
    <h3>Add New Medicine</h3>

    <form @submit.prevent="addMedicine">
      <input v-model="name" type="text" placeholder="Medicine Name" required />
      <input v-model.number="quantity" type="number" placeholder="Quantity" required />
      <input v-model="expiryDate" type="date" required />

      <button type="submit">Add Medicine</button>
    </form>
  </div>
</template>

<script>
export default {
  name: 'MedicineForm',
  data() {
    return {
      name: '',
      quantity: '',
      expiryDate: ''
    };
  },
  methods: {
    addMedicine() {
      const medicine = {
        id: Date.now(),
        name: this.name,
        quantity: this.quantity,
        expiryDate: this.expiryDate
      };

      const medicines = JSON.parse(localStorage.getItem('medicines') || '[]');
      medicines.push(medicine);
      localStorage.setItem('medicines', JSON.stringify(medicines));

      // Clear form
      this.name = '';
      this.quantity = '';
      this.expiryDate = '';

      // Emit event to reload MedicineList
      this.$emit('medicine-added');
    }
  }
};
</script>

<style scoped>
.medicine-form {
  border: 1px solid #ddd;
  padding: 15px;
  margin-bottom: 20px;
  border-radius: 8px;
}

input {
  width: 100%;
  margin: 8px 0;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

button {
  padding: 8px 12px;
  cursor: pointer;
}
</style>
