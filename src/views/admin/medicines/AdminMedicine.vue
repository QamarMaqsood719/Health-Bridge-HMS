<template>
  <div class="medicine-container">
    <h2 class="title">Medicine Inventory</h2>

    <!-- Export and Add buttons -->
    <div class="mb-3 d-flex justify-content-between">
      <button class="btn btn-success" @click="createMedicine">
        <i class="bi bi-plus-circle me-1"></i> Add Medicine
      </button>
      <button class="btn btn-outline-primary" @click="exportMedicines">
        <i class="bi bi-file-earmark-excel me-1"></i> Export to Excel
      </button>
    </div>

    <table class="table table-hover table-bordered">
      <thead class="table-dark">
        <tr>
          <th><i class="bi bi-hash me-1"></i>#</th>
          <th><i class="bi bi-capsule me-1"></i> Medicine Name</th>
          <th><i class="bi bi-bag-plus me-1"></i> Brand</th>
          <th><i class="bi bi-box-seam me-1"></i> Stock</th>
          <th><i class="bi bi-currency-rupee me-1"></i> Price</th>
          <th><i class="bi bi-calendar2-event me-1"></i> Expiry Date</th>
          <th><i class="bi bi-gear me-1"></i> Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(medicine, index) in medicines" :key="medicine.id">
          <td>{{ index + 1 }}</td>
          <td>{{ medicine.name }}</td>
          <td>{{ medicine.brand }}</td>
          <td>{{ medicine.stock }}</td>
          <td>Rs. {{ medicine.price }}</td>
          <td>{{ formatDate(medicine.expiry_date) }}</td>
          <td>
            <button
              class="btn btn-sm btn-primary me-2"
              @click="editMedicine(medicine)"
            >
              <i class="bi bi-pencil-square me-1"></i> Edit
            </button>
            <button
              class="btn btn-sm btn-danger"
              @click="deleteMedicine(medicine.id)"
            >
              <i class="bi bi-trash me-1"></i> Delete
            </button>
          </td>
        </tr>
      </tbody>
    </table>

    <div v-if="loading" class="text-center mt-4">
      <span class="spinner-border text-primary"></span>
    </div>

    <div
      v-if="!loading && medicines.length === 0"
      class="text-center mt-4 text-muted"
    >
      No medicines found.
    </div>
  </div>
</template>

<script>
import axios from "@/axios"; // axios instance

export default {
  name: "AdminMedicine",
  data() {
    return {
      medicines: [],
      loading: true,
    };
  },
  methods: {
    async fetchMedicines() {
      try {
        const res = await axios.get("/admin/medicines");
        this.medicines = res.data?.data || [];
      } catch (error) {
        console.error("Failed to load medicines:", error);
      } finally {
        this.loading = false;
      }
    },
    formatDate(dateStr) {
      const options = { year: "numeric", month: "short", day: "numeric" };
      return new Date(dateStr).toLocaleDateString(undefined, options);
    },
    createMedicine() {
      // Navigate to medicine creation page or open modal
      this.$router.push("/admin/medicines/create");
    },
    editMedicine(medicine) {
      // Navigate to edit page using medicine id
      this.$router.push(`/admin/medicines/${medicine.id}`);
    },
    async deleteMedicine(id) {
      if (!confirm("Are you sure you want to delete this medicine?")) return;
      try {
        await axios.delete(`/admin/medicines/${id}`);
        this.medicines = this.medicines.filter((m) => m.id !== id);
      } catch (error) {
        console.error("Failed to delete medicine:", error);
      }
    },
    async exportMedicines() {
      try {
        const response = await axios.get("/admin/medicines/export", {
          responseType: "blob", 
        });

        const blob = new Blob([response.data], {
          type: "application/vnd.ms-excel",
        });
        const url = window.URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", "medicines.xlsx");
        document.body.appendChild(link);
        link.click();
        link.remove();
      } catch (error) {
        console.error("Failed to export medicines:", error);
      }
    },
  },
  mounted() {
    this.fetchMedicines();
  },
};
</script>

<style scoped>
.medicine-container {
  padding: 20px;
}

.title {
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 20px;
}
</style>
