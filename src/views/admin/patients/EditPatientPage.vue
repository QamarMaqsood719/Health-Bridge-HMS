<template>
  <div class="container mt-5">
    <h2>Edit Patient</h2>
    <div v-if="isLoading">Loading patient data...</div>
    <div v-else>
      <form @submit.prevent="updatePatient">
        <div class="mb-3">
          <label>Name:</label>
          <input type="text" v-model="form.name" class="form-control" />
        </div>
        <div class="mb-3">
          <label>Email:</label>
          <input type="email" v-model="form.email" class="form-control" />
        </div>
        <div class="mb-3">
          <label>Phone:</label>
          <input type="text" v-model="form.phone" class="form-control" />
        </div>
        <button type="submit" class="btn btn-primary">Update</button>
      </form>
    </div>
  </div>
</template>


<script>
import axios from "@/axios"; 

export default {
  props: ['id'],
  data() {
    return {
      isLoading: true,
      form: {
        name: "",
        email: "",
        phone: ""
      }
    };
  },
  mounted() {
    this.loadPatientData();
  },
  methods: {
    async loadPatientData() {
      try {
        const res = await axios.get(`/patients/${this.id}`);
        this.form = {
          name: res.data.name,
          email: res.data.email,
          phone: res.data.phone
        };
      } catch (error) {
        console.error("Error loading patient data", error);
      } finally {
        this.isLoading = false;
      }
    },
    async updatePatient() {
      try {
        await axios.put(`/patients/${this.id}`, this.form);
        alert("Patient updated successfully!");
        this.$router.push("/patients");
      } catch (error) {
        console.error("Error updating patient", error);
      }
    }
  }
};
</script>
