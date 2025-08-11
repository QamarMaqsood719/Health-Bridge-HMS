<template>
  <div
    class="modal fade"
    id="editPatientModal"
    tabindex="-1"
    role="dialog"
    aria-labelledby="editModalLabel"
    aria-hidden="true"
  >
    <div class="modal-dialog modal-lg" role="document">
      <div class="modal-content shadow-lg rounded">

        <div class="modal-header bg-primary text-white">
          <h5 class="modal-title" id="editModalLabel">Edit Patient</h5>
          <button type="button" class="close text-white" data-dismiss="modal" @click="$emit('close')">
            <span>&times;</span>
          </button>
        </div>

        <div class="modal-body p-4">
          <form @submit.prevent="updatePatient">
            <div class="form-row">
              <div class="form-group col-md-6">
                <label>Name</label>
                <input type="text" class="form-control" v-model="form.name" required />
              </div>
              <div class="form-group col-md-6">
                <label>Email</label>
                <input type="email" class="form-control" v-model="form.email" required />
              </div>
            </div>

            <div class="form-row">
              <div class="form-group col-md-6">
                <label>Phone</label>
                <input type="text" class="form-control" v-model="form.phone" />
              </div>
              <div class="form-group col-md-6">
                <label>Address</label>
                <input type="text" class="form-control" v-model="form.address" />
              </div>
            </div>

            <div class="form-group">
              <label>Patient History</label>
              <textarea class="form-control" rows="4" v-model="form.history" placeholder="Add any relevant medical history..."></textarea>
            </div>

            <div class="modal-footer justify-content-between px-0">
              <button type="button" class="btn btn-secondary" data-dismiss="modal">Close</button>
              <button type="submit" class="btn btn-success">Update Patient</button>
            </div>
          </form>
        </div>

      </div>
    </div>
  </div>
</template>

<script>
import axios from "../../../axios";

export default {
  props: ["patient"],
  data() {
    return {
      form: {
        name: "",
        email: "",
        phone: "",
        address: "",
        history: "", // replaced gender with history
      },
    };
  },
  watch: {
    patient: {
      immediate: true,
      handler(newVal) {
        if (newVal) {
          this.form = {
            name: newVal.name || "",
            email: newVal.email || "",
            phone: newVal.phone || "",
            address: newVal.address || "",
            history: newVal.history || "", // adjust based on your backend
          };
        }
      },
    },
  },
  methods: {
    async updatePatient() {
  try {
    await axios.put(`/admin/patients/${this.patient.id}`, this.form);
    alert("Patient updated successfully!");
    this.$emit("updated"); // parent will hide the modal
  } catch (error) {
    console.error("Update failed:", error);
    alert("Failed to update patient.");
  }
},
  },
};
</script>

<style scoped>
.modal-header {
  border-bottom: 1px solid #dee2e6;
}
.modal-content {
  border: none;
}
</style>
