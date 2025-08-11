<template>
  <div class="container mt-4">
    <h2 class="text-primary fw-bold">Export Bill</h2>
    <p>Exporting bill for Appointment ID: {{ $route.params.id }}</p>

    <button class="btn btn-primary mt-3" @click="exportBill">
      Download Bill (Excel)
    </button>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "ExportBill",
  methods: {
    async exportBill() {
      try {
        const appointmentId = this.$route.params.id;
        const res = await axios.get(
          `/admin/billing/appointments/${appointmentId}/bill/export`,
          { responseType: "blob" }
        );

        const url = window.URL.createObjectURL(new Blob([res.data]));
        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", `bill_${appointmentId}.xlsx`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        console.log("Bill exported successfully!");
      } catch (err) {
        console.error("Error exporting bill:", err);
      }
    }
  }
};
</script>
