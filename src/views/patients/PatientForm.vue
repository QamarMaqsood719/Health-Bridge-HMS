<template>
  <form @submit.prevent="handleSubmit" class="form-group">
    <div class="mb-3">
      <label>Name</label>
      <input v-model="formData.name" type="text" class="form-control" required />
    </div>

    <div class="mb-3">
      <label>Email</label>
      <input v-model="formData.email" type="email" class="form-control" required />
    </div>

    <div class="mb-3">
      <label>Date of Birth</label>
      <input v-model="formData.dob" type="date" class="form-control" required />
    </div>

    <div class="mb-3">
      <label>Gender</label>
      <select v-model="formData.gender" class="form-control" required>
        <option disabled value="">Select Gender</option>
        <option value="male">Male</option>
        <option value="female">Female</option>
      </select>
    </div>

    <div class="mb-3">
      <label>Phone</label>
      <input v-model="formData.phone" type="text" class="form-control" required />
    </div>

    <div class="mb-3">
      <label>Address</label>
      <textarea v-model="formData.address" class="form-control" required></textarea>
    </div>

    <button type="submit" class="btn btn-success">
      {{ isEdit ? 'Update' : 'Submit' }}
    </button>
    <button type="button" class="btn btn-secondary ml-2" @click="$router.back()">Cancel</button>
  </form>
</template>

<script>
export default {
  name: 'PatientForm',
  props: {
    initialData: {
      type: Object,
      default: () => ({
        name: '',
        email: '',
        dob: '',
        gender: '',
        phone: '',
        address: ''
      })
    },
    isEdit: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      formData: { ...this.initialData }
    };
  },
  methods: {
    handleSubmit() {
      this.$emit('submit', this.formData);
    }
  }
};
</script>
