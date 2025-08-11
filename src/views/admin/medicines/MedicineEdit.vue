<template>
  <div class="container mt-4">
    <h2 class="mb-4">Edit Medicine</h2>
    <form @submit.prevent="submitForm">
      <div class="mb-3">
        <label class="form-label">Medicine Name</label>
        <input type="text" class="form-control" v-model="form.name" required />
      </div>

      <div class="mb-3">
        <label class="form-label">Brand</label>
        <input type="text" class="form-control" v-model="form.brand" required />
      </div>

      <div class="mb-3">
        <label class="form-label">Stock</label>
        <input type="number" class="form-control" v-model="form.stock" required />
      </div>

      <div class="mb-3">
        <label class="form-label">Price</label>
        <input type="number" class="form-control" v-model="form.price" required />
      </div>

      <div class="mb-3">
        <label class="form-label">Expiry Date</label>
        <input type="date" class="form-control" v-model="form.expiry_date" required />
      </div>

      <button type="submit" class="btn btn-primary">
        <i class="bi bi-pencil-square me-1"></i> Update Medicine
      </button>

      <button type="button" class="btn btn-secondary ms-2" @click="goBack">
        Cancel
      </button>
    </form>
  </div>
</template>

<script>
import axios from "@/axios";

export default {
  name: "MedicineEdit",
  data() {
    return {
      form: {
        name: "",
        brand: "",
        stock: 0,
        price: 0,
        expiry_date: "",
      },
    };
  },
  async mounted() {
    const medicineId = this.$route.params.id;
    try {
      const res = await axios.get(`/admin/medicines/${medicineId}`);
      this.form = res.data?.data || {};
    } catch (error) {
      console.error("Failed to load medicine:", error);
      alert("Failed to load medicine data.");
    }
  },
  methods: {
    async submitForm() {
      const medicineId = this.$route.params.id;
      try {
        await axios.put(`/admin/medicines/${medicineId}`, this.form);
        alert("Medicine updated successfully!");
        this.$router.push("/admin/medicines");
      } catch (error) {
        console.error("Failed to update medicine:", error);
        alert("Failed to update medicine.");
      }
    },
    goBack() {
      this.$router.push("/admin/medicines");
    },
  },
};
</script>
