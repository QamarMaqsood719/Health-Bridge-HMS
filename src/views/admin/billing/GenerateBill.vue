<template>
  <div class="container mt-4">
    <div class="row">
      <!-- Left Side: Bills List -->
      <div class="col-md-6">
        <h2 class="text-primary fw-bold">All Bills</h2>
        <div v-if="bills.length" class="list-group mt-3">
          <div
            v-for="bill in bills"
            :key="bill.id"
            class="list-group-item list-group-item-action"
          >
            <strong>Bill ID:</strong> {{ bill.id }} <br>
            <strong>Appointment:</strong> {{ bill.appointment_id }} <br>
            <strong>Total:</strong> {{ bill.total_amount }}
          </div>
        </div>
        <div v-else class="alert alert-warning mt-3">No bills found.</div>
      </div>

      <!-- Right Side: Generate Bill Form -->
      <div class="col-md-6">
        <h2 class="text-success fw-bold">Generate Bill</h2>
        <p>Generating bill for Appointment ID: {{ $route.params.id }}</p>

        <form @submit.prevent="generateBill" class="card p-4 shadow-sm mt-3">
          <div class="mb-3">
            <label class="form-label">Consultation Fee</label>
            <input
              type="number"
              class="form-control"
              v-model.number="form.consultation_fee"
              required
            />
          </div>

          <div class="mb-3">
            <label class="form-label">Medicine Fee</label>
            <input
              type="number"
              class="form-control"
              v-model.number="form.medicine_fee"
              required
            />
          </div>

          <div class="mb-3">
            <label class="form-label">Lab Fee</label>
            <input
              type="number"
              class="form-control"
              v-model.number="form.lab_fee"
              required
            />
          </div>

          <button type="submit" class="btn btn-success">
            Generate Bill
          </button>
        </form>

        <div v-if="message" class="alert alert-info mt-3">
          {{ message }}
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import api from "@/axios";

export default {
  name: "GenerateBill",
  data() {
    return {
      bills: [],
      form: {
        consultation_fee: 0,
        medicine_fee: 0,
        lab_fee: 0
      },
      message: null
    };
  },
  mounted() {
    this.fetchBills();
  },
  methods: {
    async fetchBills() {
      try {
        const res = await api.get("/admin/bills");
        this.bills = res.data;
      } catch (err) {
        console.error("Error fetching bills:", err);
      }
    },
    async generateBill() {
      try {
        const appointmentId = this.$route.params.id;
        await api.post(
          `/admin/billing/appointments/${appointmentId}`,
          this.form
        );
        this.message = "Bill successfully generated!";
        this.fetchBills(); // Refresh bills list
      } catch (err) {
        console.error("Error generating bill:", err);
        this.message = "Failed to generate bill.";
      }
    }
  }
};
</script>
