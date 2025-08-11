<template>
  <div class="billing-history">
    <h3>Billing History</h3>

    <table v-if="bills.length">
      <thead>
        <tr>
          <th>#</th>
          <th>Patient Name</th>
          <th>Date</th>
          <th>Total</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(bill, index) in bills" :key="bill.id">
          <td>{{ index + 1 }}</td>
          <td>{{ bill.patientName }}</td>
          <td>{{ bill.date }}</td>
          <td>{{ bill.total }}</td>
          <td>
            <button @click="deleteBill(bill.id)">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>

    <p v-else>No billing records found.</p>
  </div>
</template>

<script>
export default {
  name: 'BillingHistory',
  props: {
    reload: {
      type: Number,
      default: 0
    }
  },
  data() {
    return {
      bills: []
    };
  },
  watch: {
    reload() {
      this.loadBills();
    }
  },
  mounted() {
    this.loadBills();
  },
  methods: {
    loadBills() {
      const data = JSON.parse(localStorage.getItem('bills') || '[]');
      this.bills = data;
    },
    deleteBill(id) {
      const confirmDelete = confirm('Are you sure to delete this bill?');
      if (!confirmDelete) return;

      const updated = this.bills.filter(b => b.id !== id);
      localStorage.setItem('bills', JSON.stringify(updated));
      this.bills = updated;
    }
  }
};
</script>

<style scoped>
.billing-history {
  border: 1px solid #ddd;
  padding: 15px;
  border-radius: 8px;
  background: #f9f9f9;
}

table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 10px;
}

th, td {
  padding: 8px;
  border: 1px solid #ccc;
  text-align: left;
}

button {
  padding: 5px 10px;
  background: #e74c3c;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
</style>
