<template>
  <div class="container mt-4">
    <h2 class="text-success text-center mb-4">Add New Doctor</h2>

    <form @submit.prevent="submitDoctor">
      <!-- Basic Info -->
      <div class="form-group">
        <label>Name</label>
        <input v-model="form.name" type="text" class="form-control" required />
      </div>

      <div class="form-group">
        <label>Email</label>
        <input v-model="form.email" type="email" class="form-control" required />
      </div>

      <div class="form-group">
        <label>Password</label>
        <input v-model="form.password" type="password" class="form-control" required />
      </div>

      <div class="form-group">
        <label>Confirm Password</label>
        <input v-model="form.confirm_password" type="password" class="form-control" required />
      </div>

      <div class="form-group">
  <label>Specialization</label>
  <select v-model="form.specialization_id" class="form-control" required>
    <option disabled value="">Select Specialization</option>
    <option v-for="s in specializations" :key="s.id" :value="s.id">
      {{ s.name }}
    </option>
  </select>
</div>


      <!-- Profile Picture Upload -->
      <div class="form-group">
        <label>Profile Picture</label>
        <input type="file" class="form-control-file" @change="handleFileUpload" accept="image/*" />
        <div v-if="previewUrl" class="mt-2">
          <img :src="previewUrl" alt="Preview" class="img-thumbnail" width="100" height="100" />
        </div>
      </div>

      <!-- 🔥 Availability Rows -->
      <div class="form-group">
        <label class="d-block">Availability</label>

        <div
          v-for="(slot, index) in availabilitySlots"
          :key="index"
          class="form-row align-items-center mb-2"
        >
          <div class="col-md-4 mb-1">
            <select v-model="slot.day" class="form-control" required>
              <option disabled value="">Select Day</option>
              <option v-for="day in daysOfWeek" :key="day" :value="day">
                {{ capitalize(day) }}
              </option>
            </select>
          </div>
          <div class="col-md-3 mb-1">
            <input v-model="slot.start" type="time" class="form-control" required />
          </div>
          <div class="col-md-3 mb-1">
            <input v-model="slot.end" type="time" class="form-control" required />
          </div>
          <div class="col-md-2 text-center mb-1">
            <button type="button" class="btn btn-outline-danger btn-sm" @click="removeSlot(index)" title="Remove">
              <strong>&times;</strong>
            </button>
          </div>
        </div>

        <button type="button" class="btn btn-outline-success btn-sm mt-2" @click="addSlot">
          + Add Availability
        </button>
      </div>

      <!-- Submit Buttons -->
      <div class="mt-4">
        <button type="submit" class="btn btn-success">Submit</button>
        <button @click.prevent="$router.push('/admin/doctors')" class="btn btn-secondary ml-2">Cancel</button>
      </div>
    </form>
  </div>
</template>


<script>
import axios from '../../../axios';

export default {
  name: 'AddDoctor',
  data() {
    return {
      form: {
        name: '',
        email: '',
        password: '',
        confirm_password: '', 
        specialization_id: '', 
        profile_picture: '',
      },
      availabilitySlots: [
        { day: '', start: '', end: '' }
      ],
      selectedFile: null,
      previewUrl: null,
      daysOfWeek: [
        'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'
      ],
      specializations: [], 
    };
  },
  created() {
    // Get specialization list on mount
    this.fetchSpecializations();
  },
  methods: {
    capitalize(word) {
      return word.charAt(0).toUpperCase() + word.slice(1);
    },
    handleFileUpload(event) {
      const file = event.target.files[0];
      if (file) {
        this.selectedFile = file;
        this.previewUrl = URL.createObjectURL(file);
      }
    },
    addSlot() {
      this.availabilitySlots.push({ day: '', start: '', end: '' });
    },
    removeSlot(index) {
      this.availabilitySlots.splice(index, 1);
    },

    // Get specialization list from API (or mock it)
    async fetchSpecializations() {
  try {
    const res = await axios.get('/admin/specializations');
    console.log("Specializations loaded:", res.data);
    this.specializations = res.data.data || [];
  } catch (err) {
    console.error('Failed to load specializations:', err);
  }
},

    async submitDoctor() {
  const formData = new FormData();

  // Basic fields
  formData.append('name', this.form.name);
  formData.append('email', this.form.email);
  formData.append('password', this.form.password);
  formData.append('password_confirmation', this.form.confirm_password);
  formData.append('specialization_id', this.form.specialization_id);

  // Availability (as proper array items)
  this.availabilitySlots.forEach((slot, index) => {
    if (slot.day && slot.start && slot.end) {
      formData.append(`availability[${index}][day]`, slot.day);
      formData.append(`availability[${index}][start]`, slot.start);
      formData.append(`availability[${index}][end]`, slot.end);
    }
  });

  // File
  if (this.selectedFile) {
    formData.append('profile_picture', this.selectedFile);
  }

  // Submit to API
  try {
    const response = await axios.post('/admin/doctors', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    console.log(response);
    alert('Doctor added successfully!');
    this.$router.push('/admin/doctors');
  } catch (error) {
    console.error('Failed to add doctor:', error);
    alert('Error adding doctor.');
  }
}

  },
};
</script>

