<template>
  <div class="container mt-4">
    <h2 class="text-success text-center">Edit Patient</h2>

    <form @submit.prevent="updatePatient">
      <div class="form-group">
        <label>Name</label>
        <input v-model="patient.name" class="form-control" required />
      </div>

      <div class="form-group">
        <label>Email</label>
        <input v-model="patient.email" class="form-control" required />
      </div>

      <div class="form-group">
        <label>DOB</label>
        <input type="date" v-model="patient.dob" class="form-control" />
      </div>

      <div class="form-group">
        <label>Gender</label>
        <select v-model="patient.gender" class="form-control">
          <option>male</option>
          <option>female</option>
        </select>
      </div>

      <div class="form-group">
        <label>Phone</label>
        <input v-model="patient.phone" class="form-control" />
      </div>

      <div class="form-group">
        <label>Address</label>
        <input v-model="patient.address" class="form-control" />
      </div>

      <button type="submit" class="btn btn-primary mt-3">Update Patient</button>
    </form>
  </div>
</template>

<script>
import axios from "../../../axios";

export default {
  name: "EditPatient",
  data() {
    return {
      patient: {
        name: "",
        email: "",
        dob: "",
        gender: "",
        phone: "",
        address: ""
      },
    };
  },
  mounted() {
    this.fetchPatient();
  },
  methods: {
    async fetchPatient() {
      const id = this.$route.params.id;
      try {
        const response = await axios.get(`/admin/patients/${id}`);
        this.patient = response.data.data;
      } catch (error) {
        console.error("Error fetching patient:", error);
        alert("Failed to load patient data");
      }
    },
    async updatePatient() {
      const id = this.$route.params.id;
      try {
        await axios.put(`/admin/patients/${id}`, this.patient);
        alert("Patient updated successfully");
        this.$router.push("/admin/patients");
      } catch (error) {
        console.error("Update failed:", error);
        alert("Failed to update patient");
      }
    }
  }
};
</script>
