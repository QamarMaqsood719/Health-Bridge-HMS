<template>
  <div class="doctor-list">
    <h3>All Doctors</h3>

    <table v-if="doctors.length">
      <thead>
        <tr>
          <th>#</th>
          <th>Name</th>
          <th>Specialization</th>
          <th>Availability</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(doctor, index) in doctors" :key="doctor.id">
          <td>{{ index + 1 }}</td>
          <td>{{ doctor.name }}</td>
          <td>{{ doctor.specialization }}</td>
          <td>{{ doctor.availability }}</td>
          <td>
            <button @click="deleteDoctor(doctor.id)">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>

    <p v-else>No doctors found.</p>
  </div>
</template>

<script>
export default {
  name: 'DoctorList',
  props: {
    reload: {
      type: Number,
      default: 0
    }
  },
  data() {
    return {
      doctors: []
    };
  },
  watch: {
    reload() {
      this.loadDoctors();
    }
  },
  mounted() {
    this.loadDoctors();
  },
  methods: {
    loadDoctors() {
      const data = JSON.parse(localStorage.getItem('doctors') || '[]');
      this.doctors = data;
    },
    deleteDoctor(id) {
      const confirmed = confirm('Are you sure you want to delete this doctor?');
      if (!confirmed) return;

      const updated = this.doctors.filter(d => d.id !== id);
      localStorage.setItem('doctors', JSON.stringify(updated));
      this.doctors = updated;
    }
  }
};
</script>

<style scoped>
.doctor-list {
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
