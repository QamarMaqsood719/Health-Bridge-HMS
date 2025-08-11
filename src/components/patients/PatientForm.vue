<template>
  <div class="patient-form">
    <h3>Add New Patient</h3>

    <form @submit.prevent="addPatient">
      <input v-model="name" type="text" placeholder="Name" required />
      <input v-model.number="age" type="number" placeholder="Age" required />
      
      <select v-model="gender" required>
        <option value="" disabled>Select Gender</option>
        <option>Male</option>
        <option>Female</option>
        <option>Other</option>
      </select>

      <button type="submit">Add Patient</button>
    </form>
  </div>
</template>

<script>
export default {
  name: 'PatientForm',
  data() {
    return {
      name: '',
      age: '',
      gender: ''
    };
  },
  methods: {
    addPatient() {
      const patient = {
        id: Date.now(),
        name: this.name,
        age: this.age,
        gender: this.gender
      };

      const patients = JSON.parse(localStorage.getItem('patients') || '[]');
      patients.push(patient);
      localStorage.setItem('patients', JSON.stringify(patients));

      // Clear form
      this.name = '';
      this.age = '';
      this.gender = '';

      // Emit event to reload PatientList
      this.$emit('patient-added');
    }
  }
};
</script>

<style scoped>
.patient-form {
  border: 1px solid #ddd;
  padding: 15px;
  margin-bottom: 20px;
  border-radius: 8px;
}

input, select {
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
