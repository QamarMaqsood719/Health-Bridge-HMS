<template>
  <div v-if="visible">
    <!-- Bootstrap Modal Structure -->
    <div class="modal fade show d-block" tabindex="-1" style="background-color: rgba(0,0,0,0.5);">
      <div class="modal-dialog modal-lg modal-dialog-centered">
        <div class="modal-content shadow-lg rounded">

          <!-- Modal Header -->
          <div class="modal-header bg-primary text-white">
            <h5 class="modal-title">Edit Doctor</h5>
            <button type="button" class="btn-close" @click="closeModal"></button>
          </div>

          <!-- Modal Body -->
          <div class="modal-body">
            <form @submit.prevent="updateDoctor" enctype="multipart/form-data">

              <!-- Name -->
              <div class="mb-3">
                <label class="form-label">Name</label>
                <input v-model="form.name" type="text" class="form-control" required />
              </div>

              <!-- Email -->
              <div class="mb-3">
                <label class="form-label">Email</label>
                <input v-model="form.email" type="email" class="form-control" required />
              </div>

              <!-- Password -->
              <div class="mb-3">
                <label class="form-label">Password</label>
                <input v-model="form.password" type="password" class="form-control" placeholder="Leave blank to keep existing" />
              </div>

              <!-- Profile Picture -->
              <div class="mb-3">
                <label class="form-label">Profile Picture</label>
                <input type="file" class="form-control" @change="handleProfilePictureUpload" />
              </div>

              <!-- Specialization -->
              <div class="mb-3">
                <label class="form-label">Specialization</label>
                <select v-model="form.specialization_id" class="form-control" required>
                  <option disabled value="">Select Specialization</option>
                  <option v-for="spec in specializations" :key="spec.id" :value="spec.id">{{ spec.name }}</option>
                </select>
              </div>

              <!-- Availability -->
              <div class="mb-3">
                <label class="form-label">Availability</label>
                <div v-for="day in days" :key="day" class="row align-items-center mb-2">
                  <div class="col-md-3 fw-bold text-capitalize">{{ day }}</div>
                  <div class="col-md-4">
                    <input v-model="form.availability[day].start" type="time" class="form-control" />
                  </div>
                  <div class="col-md-4">
                    <input v-model="form.availability[day].end" type="time" class="form-control" />
                  </div>
                </div>
              </div>

              <!-- Footer -->
              <div class="modal-footer">
                <button type="button" class="btn btn-secondary" @click="closeModal">Close</button>
                <button type="submit" class="btn btn-success">Save Changes</button>
              </div>

            </form>
          </div>

        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "EditDoctorModal",
  props: ["doctor", "visible"],
  data() {
    return {
      form: {
        name: '',
        email: '',
        password: '',
        profile_picture: null,
        specialization_id: '',
        availability: {}
      },
      specializations: [],
      days: [
        'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'
      ]
    };
  },
  watch: {
    doctor: {
      immediate: true,
      handler(newDoctor) {
        if (newDoctor) {
          this.form.name = newDoctor.name || '';
          this.form.email = newDoctor.email || '';
          this.form.password = '';
          this.form.specialization_id = newDoctor.specialization_id || '';
          this.form.profile_picture = null;

          this.days.forEach(day => {
            const av = newDoctor.availability?.[day]?.[0];
            this.$set(this.form.availability, day, {
              start: av?.start || '',
              end: av?.end || ''
            });
          });
        }
      }
    }
  },
  mounted() {
    // load specialization list (mock/fetch here if needed)
    this.fetchSpecializations();
  },
  methods: {
    handleProfilePictureUpload(e) {
      this.form.profile_picture = e.target.files[0];
    },
    closeModal() {
      this.$emit('close');
    },
    fetchSpecializations() {
      // You can replace this with real API if needed
      this.specializations = [
        { id: 1, name: "Cardiologist" },
        { id: 2, name: "Dermatologist" },
        { id: 3, name: "Neurologist" }
      ];
    },
    updateDoctor() {
  const formData = new FormData();
  formData.append('_method', 'PUT'); // 👈 This line is essential
  formData.append('name', this.form.name);
  formData.append('email', this.form.email);
  if (this.form.password) {
    formData.append('password', this.form.password);
  }
  formData.append('specialization_id', this.form.specialization_id);

  const formattedAvailability = {};
  this.days.forEach(day => {
    const slot = this.form.availability[day];
    if (slot.start && slot.end) {
      formattedAvailability[day] = [{ start: slot.start, end: slot.end }];
    }
  });
  formData.append('availability', JSON.stringify(formattedAvailability));

  if (this.form.profile_picture) {
    formData.append('profile_picture', this.form.profile_picture);
  }

  this.$emit('updated', formData);
}
  }
};
</script>

<style scoped>
/* Optional: Improve modal shadow and border radius */
.modal-content {
  border-radius: 10px;
}
</style>
