<template>
  <div class="page-container">
    <h2 class="mb-4 text-success text-center">All Doctors</h2>

    <div v-if="isLoading" class="text-center">
      <p>Loading doctors...</p>
    </div>

    <div v-else>
      <button class="btn btn-success mb-3" @click="goToAddDoctor">
        + Add New Doctor
      </button>

      <table class="table table-bordered table-hover">
        <thead class="thead-dark">
          <tr>
            <th>Profile</th>
            <th>Name</th>
            <th>Email</th>
            <th>Specialization</th>
            <th>Availability</th>
            <th>Registered</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="doctor in doctors" :key="doctor.id">
            <td>
              <img
                :src="
                  doctor.profile_picture || 'https://via.placeholder.com/50'
                "
                alt="Doctor Image"
                width="50"
                height="50"
                class="rounded-circle"
              />
            </td>
            <td>{{ doctor.name }}</td>
            <td>{{ doctor.email }}</td>
            <td>{{ doctor.specialization }}</td>

            <td>
              <ul class="list-group">
                <li
                  v-for="(slots, dayKey) in getAvailableDays(doctor)"
                  :key="dayKey"
                  class="list-group-item d-flex justify-content-between align-items-center p-1"
                >
                  <strong>{{ getFullDayName(dayKey) }}:</strong>
                  <span>
                    <span v-for="(slot, index) in slots" :key="index">
                      {{ slot.from }}–{{ slot.to }}
                      <span v-if="index < slots.length - 1">, </span>
                    </span>
                  </span>
                </li>
                <li
                  v-if="Object.keys(getAvailableDays(doctor)).length === 0"
                  class="list-group-item text-muted p-1"
                >
                  Not available
                </li>
              </ul>
            </td>

            <td>{{ formatDateTime(doctor.created_at) }}</td>

            <td>
              <div class="action-buttons">
                <button
                  class="btn btn-primary btn-sm"
                  @click="openEditModal(doctor)"
                  title="Edit"
                >
                  <i class="fas fa-edit"></i>
                </button>
                <button
                  class="btn btn-danger btn-sm"
                  @click="deleteDoctor(doctor)"
                  title="Delete"
                >
                  <i class="fas fa-trash"></i>
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Edit Modal -->

    <EditDoctorModal
  :visible="showModal"
  :doctor="selectedDoctor"
  @close="showModal = false"
  @updated="handleDoctorUpdated"
/>

  </div>
</template>

<script>
import axios from "../../../axios";
import EditDoctorModal from "./EditDoctorModal.vue";

export default {
  name: "AdminDoctors",
  components: { EditDoctorModal },
  data() {
    return {
      isLoading: true,
      doctors: [],
      selectedDoctor: null,
      showModal: false,
    };
  },
  mounted() {
    this.fetchDoctors();
  },
  methods: {
    // Short to full day name map
    getFullDayName(short) {
      const map = {
        monday: "Monday",
        tuesday: "Tuesday",
        wednesday: "Wednesday",
        thursday: "Thursday",
        friday: "Friday",
        saturday: "Saturday",
        sunday: "Sunday",
      };
      return map[short.toLowerCase()] || short;
    },
    goToAddDoctor() {
  // You can update the route as needed
  this.$router.push("/admin/doctors/add");
},

    // Converts raw slots to structured object
    getAvailableDays(doctor) {
      const result = {};
      const availability = doctor.availability;

      console.log("Doctor availability:", availability);

      if (!availability || typeof availability !== "object") return result;

      for (const [day, slots] of Object.entries(availability)) {
        console.log("Day:", day, "Slots:", slots);

        if (
          Array.isArray(slots) &&
          slots.length > 0 &&
          typeof slots[0] === "string"
        ) {
          result[day] = slots.map((slot) => {
            const [from, to] = slot.split("–").map((s) => s.trim());
            return { from, to };
          });
        }
      }

      return result;
    },

    // Convert created_at to '22 Jul 2025'
    formatDateTime(dateTimeStr) {
      const date = new Date(dateTimeStr);
      return date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      });
    },

    //  EMOVE JQuery modal handling
    openEditModal(doctor) {
      this.selectedDoctor = { ...doctor };
      this.showModal = true;
    },

   handleDoctorUpdated(formData) {
  if (!this.selectedDoctor || !this.selectedDoctor.id) return;

  axios
    .put(`/admin/doctors/${this.selectedDoctor.id}`, formData)
    .then((res) => {
      if (res.data.status) {
        this.showModal = false;
        this.selectedDoctor = null;
        this.fetchDoctors();
      }
    })
    .catch((err) => {
      console.error("Doctor update failed:", err);
    });
},

    async fetchDoctors() {
      this.isLoading = true;
      try {
        const response = await axios.get(`/admin/doctors`);
        console.log("Raw response:", response);
        console.log("Fetched doctors data:", response.data.data);
        this.doctors = response.data.data;
      } catch (error) {
        console.error("Error fetching doctors:", error);
      } finally {
        this.isLoading = false;
      }
    },

    deleteDoctor(doctor) {
      if (confirm(`Delete doctor ${doctor.name}?`)) {
        axios
          .delete(`/admin/doctors/${doctor.id}`)
          .then(() => {
            alert("Doctor deleted successfully");
            this.fetchDoctors();
          })
          .catch((error) => {
            console.error("Failed to delete doctor:", error);
            alert("Delete failed");
          });
      }
    },
  },
};
</script>

<style>
.action-buttons {
  display: flex;
  gap: 6px;
  justify-content: center;
  align-items: center;
}
</style>
