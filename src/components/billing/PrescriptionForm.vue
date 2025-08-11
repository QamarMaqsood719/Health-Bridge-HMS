<template>
  <div class="prescription-form">
    <h3>Create Prescription</h3>

    <form @submit.prevent="createPrescription">
      <input v-model="patientName" type="text" placeholder="Patient Name" required />

      <textarea v-model="prescriptionText" placeholder="Enter prescription details" rows="5" required></textarea>

      <button type="submit">Save Prescription</button>
    </form>
  </div>
</template>

<script>
export default {
  name: 'PrescriptionForm',
  data() {
    return {
      patientName: '',
      prescriptionText: ''
    };
  },
  methods: {
    createPrescription() {
      const newPrescription = {
        id: Date.now(),
        patientName: this.patientName,
        text: this.prescriptionText,
        date: new Date().toLocaleDateString()
      };

      const prescriptions = JSON.parse(localStorage.getItem('prescriptions') || '[]');
      prescriptions.push(newPrescription);
      localStorage.setItem('prescriptions', JSON.stringify(prescriptions));

      // Reset form
      this.patientName = '';
      this.prescriptionText = '';

      // Notify parent to reload
      this.$emit('prescription-saved');
    }
  }
};
</script>

<style scoped>
.prescription-form {
  border: 1px solid #ddd;
  padding: 15px;
  margin-bottom: 20px;
  border-radius: 8px;
  background: #f9f9f9;
}

input, textarea {
  width: 100%;
  margin: 8px 0;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

button {
  padding: 8px 12px;
  cursor: pointer;
  background: #2ecc71;
  color: white;
  border: none;
  border-radius: 4px;
}
</style>
