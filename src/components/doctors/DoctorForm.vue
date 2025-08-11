<template>
  <div class="doctor-form">
    <h3>Add New Doctor</h3>
    <form @submit.prevent="addDoctor">
      <input v-model="name" type="text" placeholder="Name" required />
      <input v-model="specialization" type="text" placeholder="Specialization" required />
      
      <select v-model="availability" required>
        <option disabled value="">Select Availability</option>
        <option>Mon-Fri</option>
        <option>Weekends</option>
        <option>24/7</option>
      </select>

      <button type="submit">Add Doctor</button>
    </form>
  </div>
</template>

<script>
export default {
  name: 'DoctorForm',
  data() {
    return {
      name: '',
      specialization: '',
      availability: ''
    };
  },
  methods: {
    addDoctor() {
      const doctor = {
        id: Date.now(),
        name: this.name,
        specialization: this.specialization,
        availability: this.availability
      };

      const doctors = JSON.parse(localStorage.getItem('doctors') || '[]');
      doctors.push(doctor);
      localStorage.setItem('doctors', JSON.stringify(doctors));

      this.name = '';
      this.specialization = '';
      this.availability = '';

      this.$emit('doctor-added');
    }
  }
};
</script>

<style scoped>
.doctor-form {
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
