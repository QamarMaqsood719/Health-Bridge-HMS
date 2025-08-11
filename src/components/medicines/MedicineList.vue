<template>
  <div class="medicine-list">
    <h3>All Medicines</h3>

    <table v-if="medicines.length">
      <thead>
        <tr>
          <th>#</th>
          <th>Name</th>
          <th>Quantity</th>
          <th>Expiry Date</th>
          <th>Status</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(medicine, index) in medicines" :key="medicine.id">
          <td>{{ index + 1 }}</td>
          <td>{{ medicine.name }}</td>
          <td>{{ medicine.quantity }}</td>
          <td>{{ medicine.expiryDate }}</td>
          <td>
            <span :class="getStatusClass(medicine)">
              {{ getStatusText(medicine) }}
            </span>
          </td>
          <td>
            <button @click="deleteMedicine(medicine.id)">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>

    <p v-else>No medicines found.</p>
  </div>
</template>

<script>
export default {
  name: 'MedicineList',
  props: {
    reload: {
      type: Number,
      default: 0
    }
  },
  data() {
    return {
      medicines: []
    };
  },
  watch: {
    reload() {
      this.loadMedicines();
    }
  },
  mounted() {
    this.loadMedicines();
  },
  methods: {
    loadMedicines() {
      const data = JSON.parse(localStorage.getItem('medicines') || '[]');
      this.medicines = data;
    },
    deleteMedicine(id) {
      const confirmDelete = confirm('Delete this medicine?');
      if (!confirmDelete) return;

      const updated = this.medicines.filter(m => m.id !== id);
      localStorage.setItem('medicines', JSON.stringify(updated));
      this.medicines = updated;
    },
    getStatusText(medicine) {
      const now = new Date();
      const expiry = new Date(medicine.expiryDate);
      if (expiry < now) return 'Expired';
      if (medicine.quantity < 5) return 'Low Stock';
      return 'OK';
    },
    getStatusClass(medicine) {
      const now = new Date();
      const expiry = new Date(medicine.expiryDate);
      if (expiry < now) return 'expired';
      if (medicine.quantity < 5) return 'low-stock';
      return 'ok';
    }
  }
};
</script>

<style scoped>
.medicine-list {
  border: 1px solid #ddd;
  padding: 15px;
  border-radius: 8px;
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
  cursor: pointer;
}

span.expired {
  color: red;
  font-weight: bold;
}

span.low-stock {
  color: orange;
  font-weight: bold;
}

span.ok {
  color: green;
  font-weight: bold;
}
</style>
