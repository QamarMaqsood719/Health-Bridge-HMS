<template>
  <div class="container mt-4">
    <h2 class="mb-4 text-primary fw-bold">Pending Bills</h2>

    <!-- Spinner -->
    <SpinnerPage :loading="isLoading" />

    <!-- Table -->
    <div v-if="!isLoading && bills.length" class="table-responsive shadow-sm rounded">
      <table class="table table-hover align-middle border table-striped">
        <thead class="table-light">
          <tr>
            <th>Appointment ID</th>
            <th>Patient</th>
            <th>Doctor</th>
            <th>Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          <tr v-for="bill in bills" :key="bill.id">
            <td>{{ bill.id }}</td>
            <td>{{ bill.patient?.name || "N/A" }}</td>
            <td>{{ bill.doctor?.name || "N/A" }}</td>
            <td>{{ bill.appointment_time || "N/A" }}</td>
            <td>
              <span class="badge bg-warning text-dark">{{ bill.status }}</span>
            </td>
            
            <td class="d-flex gap-2">
  <button 
    class="btn btn-sm btn-success"
    @click="$router.push(`/admin/billing/${bill.id}/generate`)">
    Generate Bill
  </button>
  
  <button 
    class="btn btn-sm btn-primary"
    @click="$router.push(`/admin/billing/${bill.id}/export`)">
    Export Bill
  </button>
  
  <button 
    class="btn btn-sm btn-secondary"
    @click="$router.push(`/admin/billing/${bill.id}/prescription`)">
    Export Prescription
  </button>
</td>


          </tr>
        </tbody>
      </table>
    </div>

    <!-- Empty State -->
    <div v-if="!isLoading && bills.length === 0" class="alert alert-warning mt-4">
      No pending bills found.
    </div>
  </div>
</template>

<script>
import axios from "@/axios";
import SpinnerPage from "@/components/shared/SpinnerPage.vue";
import { Toast } from "bootstrap";

export default {
  name: "AdminBilling",
  components: { SpinnerPage },
  data() {
    return {
      bills: [],
      isLoading: true,
    };
  },
  async mounted() {
    this.fetchPendingBills();
  },
  methods: {
    async fetchPendingBills() {
      this.isLoading = true;
      try {
        const res = await axios.get("/admin/billing/pending");
        this.bills = res.data?.data || [];
      } catch (err) {
        console.error("Error fetching pending bills:", err);
        this.showToast("Failed to load pending bills.", "danger");
      } finally {
        this.isLoading = false;
      }
    },

    async generateBill(appointmentId) {
      try {
        await axios.post(`/admin/billing/appointments/${appointmentId}`);
        this.showToast("Bill generated successfully!", "success");
        this.fetchPendingBills();
      } catch (err) {
        console.error(err);
        this.showToast("Failed to generate bill.", "danger");
      }
    },

    exportBill(appointmentId) {
      window.open(`/admin/billing/appointments/${appointmentId}/bill/export`, "_blank");
    },

    exportPrescription(appointmentId) {
      window.open(`/admin/billing/appointments/${appointmentId}/prescription/export`, "_blank");
    },

    showToast(message, type = "success") {
      const toast = document.createElement("div");
      toast.className = `toast align-items-center text-white bg-${type} border-0 position-fixed bottom-0 end-0 m-3`;
      toast.role = "alert";
      toast.innerHTML = `
        <div class="d-flex">
          <div class="toast-body">${message}</div>
          <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
        </div>
      `;
      document.body.appendChild(toast);
      const bsToast = new Toast(toast);
      bsToast.show();
      toast.addEventListener("hidden.bs.toast", () => toast.remove());
    }
  }
};
</script>
