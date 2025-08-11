<template>
  <div class="container mt-4">
    <h2 class="text-secondary fw-bold">Export Prescription</h2>
    <p>Exporting prescription for Appointment ID: {{ $route.params.id }}</p>

    <button class="btn btn-secondary mt-3" @click="exportPrescription">
      Download Prescription (Excel)
    </button>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "ExportPrescription",
  methods: {
    async exportPrescription() {
      try {
        const appointmentId = this.$route.params.id;
        const res = await axios.get(
          `/admin/billing/appointments/${appointmentId}/prescription/export`,
          { responseType: "blob" }
        );

        const url = window.URL.createObjectURL(new Blob([res.data]));
        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", `prescription_${appointmentId}.xlsx`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        console.log("Prescription exported successfully!");
      } catch (err) {
        console.error("Error exporting prescription:", err);
      }
    }
  }
};
</script>
