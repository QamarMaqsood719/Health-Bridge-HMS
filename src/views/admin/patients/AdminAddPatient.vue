<template>
  <div class="page-container">
    <h2>Add New Patient</h2>

    <form @submit.prevent="submitPatient" class="form-group">
      <div class="mb-3">
        <label>Name</label>
        <input
          v-model="patient.name"
          type="text"
          class="form-control"
          required
        />
      </div>

      <div class="mb-3">
        <label>Email</label>
        <input
          v-model="patient.email"
          type="email"
          class="form-control"
          required
        />
      </div>

      <div class="mb-3">
        <label>Password</label>
        <input
          v-model="patient.password"
          type="password"
          class="form-control"
          required
        />
      </div>

      <div class="mb-3">
        <label>Confirm Password</label>
        <input
          v-model="confirmPassword"
          type="password"
          class="form-control"
          required
        />
      </div>

      <div class="mb-3">
        <label>Date of Birth</label>
        <input
          v-model="patient.dob"
          type="date"
          class="form-control"
          required
        />
      </div>

      <div class="mb-3">
        <label>Gender</label>
        <select v-model="patient.gender" class="form-control" required>
          <option disabled value="">Select Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>
      </div>

      <div class="mb-3">
        <label>Phone</label>
        <input
          v-model="patient.phone"
          type="text"
          class="form-control"
          required
        />
      </div>

      <div class="mb-3">
        <label>Address</label>
        <textarea
          v-model="patient.address"
          class="form-control"
          required
        ></textarea>
      </div>

      <div class="mb-3">
        <label>Profile Picture</label>
        <input
          type="file"
          class="form-control"
          @change="handleProfilePic"
          accept="image/*"
          required
        />
      </div>

      <div class="mb-3">
        <label>Medical History Description</label>
        <textarea
          v-model="patient.medicalHistoryDescription"
          class="form-control"
          required
        ></textarea>
      </div>

      <div class="mb-3">
        <label>Medical Report (PDF/Image)</label>
        <input
          type="file"
          class="form-control"
          @change="handleMedicalReport"
          accept=".pdf,image/*"
          required
        />
      </div>

      <button type="submit" class="btn btn-success">Submit</button>
      <button
        type="button"
        class="btn btn-secondary ml-2"
        @click="$router.back()"
      >
        Cancel
      </button>
    </form>
  </div>
</template>

<script>
import axios from "../../../axios";

export default {
  name: "AdminAddPatient",
  data() {
    return {
      patient: {
        name: "",
        email: "",
        password: "",
        dob: "",
        gender: "",
        phone: "",
        address: "",
        medicalHistoryDescription: "",
      },
      confirmPassword: "",
      profilePic: null,
      medicalReport: null,
    };
  },
  methods: {
    handleProfilePic(event) {
      this.profilePic = event.target.files[0];
    },
    handleMedicalReport(event) {
      this.medicalReport = event.target.files[0];
    },
    async submitPatient() {
      if (this.patient.password !== this.confirmPassword) {
        alert("Passwords do not match!");
        return;
      }

      const formData = new FormData();
      for (const key in this.patient) {
        formData.append(key, this.patient[key]);
      }

      // Add password_confirmation for Laravel
      formData.append("password_confirmation", this.confirmPassword);

      if (this.profilePic) {
        formData.append("profilePic", this.profilePic);
      }
      if (this.medicalReport) {
        formData.append("medicalReport", this.medicalReport);
      }

      try {
        await axios.post("/admin/patients", formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });
        alert("Patient added successfully!");
        this.$router.push("/admin/patients");
      } catch (error) {
        console.error("Failed to add patient:", error.response?.data || error);
        alert(
          error.response?.data?.message ||
            "Failed to add patient! Please try again."
        );
      }
    },
  },
};

</script>

<style scoped>
.page-container {
  padding: 20px;
  max-width: 600px;
}
</style>
