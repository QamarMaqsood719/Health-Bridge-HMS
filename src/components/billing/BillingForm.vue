<template>
  <div class="billing-form">
    <h3>Generate Bill</h3>

    <form @submit.prevent="generateBill">
      <input v-model="patientName" type="text" placeholder="Patient Name" required />

      <input v-model.number="consultationFee" type="number" placeholder="Consultation Fee" required />
      <input v-model.number="testCharges" type="number" placeholder="Test Charges" required />
      <input v-model.number="medicineCost" type="number" placeholder="Medicine Cost" required />

      <p>Total: {{ total }}</p>

      <button type="submit">Save Bill</button>
    </form>
  </div>
</template>

<script>
export default {
  name: 'BillingForm',
  data() {
    return {
      patientName: '',
      consultationFee: 0,
      testCharges: 0,
      medicineCost: 0
    };
  },
  computed: {
    total() {
      return this.consultationFee + this.testCharges + this.medicineCost;
    }
  },
  methods: {
    generateBill() {
      const bill = {
        id: Date.now(),
        patientName: this.patientName,
        consultationFee: this.consultationFee,
        testCharges: this.testCharges,
        medicineCost: this.medicineCost,
        total: this.total,
        date: new Date().toLocaleDateString()
      };

      const bills = JSON.parse(localStorage.getItem('bills') || '[]');
      bills.push(bill);
      localStorage.setItem('bills', JSON.stringify(bills));

      // Clear form
      this.patientName = '';
      this.consultationFee = 0;
      this.testCharges = 0;
      this.medicineCost = 0;

      this.$emit('bill-added');
    }
  }
};
</script>

<style scoped>
.billing-form {
  border: 1px solid #ddd;
  padding: 15px;
  margin-bottom: 20px;
  border-radius: 8px;
  background: #f9f9f9;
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
  background-color: #27ae60;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
</style>
