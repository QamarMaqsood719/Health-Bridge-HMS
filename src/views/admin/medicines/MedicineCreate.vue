<template>
  <div class="container mt-4">
    <h2 class="mb-4">Add New Medicine</h2>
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

      <button type="submit" class="btn btn-success">
        <i class="bi bi-save me-1"></i> Save Medicine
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
  name: "MedicineCreate",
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
  methods: {
    async submitForm() {
      try {
        await axios.post("/admin/medicines", this.form);
        alert("Medicine added successfully!");
        this.$router.push("/admin/medicines");
      } catch (error) {
        console.error("Error adding medicine:", error);
        alert("Failed to add medicine.");
      }
    },
    goBack() {
      this.$router.push("/admin/medicines");
    },
  },
};
</script>
