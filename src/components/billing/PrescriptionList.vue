<template>
  <div class="prescription-list">
    <h3>All Prescriptions</h3>

    <table v-if="prescriptions.length">
      <thead>
        <tr>
          <th>#</th>
          <th>Patient</th>
          <th>Prescription</th>
          <th>Date</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(prescription, index) in prescriptions" :key="prescription.id">
          <td>{{ index + 1 }}</td>
          <td>{{ prescription.patientName }}</td>
          <td>{{ prescription.text }}</td>
          <td>{{ prescription.date }}</td>
          <td>
            <button @click="deletePrescription(prescription.id)">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>

    <p v-else>No prescriptions found.</p>
  </div>
</template>

<script>
export default {
  name: 'PrescriptionList',
  props: {
    reload: {
      type: Number,
      default: 0
    }
  },
  data() {
    return {
      prescriptions: []
    };
  },
  watch: {
    reload() {
      this.loadPrescriptions();
    }
  },
  mounted() {
    this.loadPrescriptions();
  },
  methods: {
    loadPrescriptions() {
      const data = JSON.parse(localStorage.getItem('prescriptions') || '[]');
      this.prescriptions = data;
    },
    deletePrescription(id) {
      const confirmed = confirm('Are you sure you want to delete this prescription?');
      if (!confirmed) return;

      const updated = this.prescriptions.filter(p => p.id !== id);
      localStorage.setItem('prescriptions', JSON.stringify(updated));
      this.prescriptions = updated;
    }
  }
};
</script>

<style scoped>
.prescription-list {
  border: 1px solid #ddd;
  padding: 15px;
  border-radius: 8px;
}

table {
  width: 100%;
  border-collapse: collapse;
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
</style>
