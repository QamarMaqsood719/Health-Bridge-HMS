<template>
  <div class="calendar-view">
    <h3>Doctor Availability Calendar</h3>

    <div v-if="doctors.length">
      <label>Select Doctor:</label>
      <select v-model="selectedDoctorId" @change="loadCalendar">
        <option disabled value="">-- Select Doctor --</option>
        <option v-for="doc in doctors" :key="doc.id" :value="doc.id">
          {{ doc.name }} ({{ doc.specialization }})
        </option>
      </select>

      <div v-if="calendar.length">
        <h4>Available Slots:</h4>
        <ul>
          <li v-for="slot in calendar" :key="slot.date + slot.time">
            {{ slot.date }} - {{ slot.time }}
          </li>
        </ul>
      </div>
      <p v-else>No slots found for this doctor.</p>
    </div>
    <p v-else>No doctors found.</p>
  </div>
</template>

<script>
export default {
  name: 'AppointmentCalendar',
  data() {
    return {
      doctors: [],
      selectedDoctorId: '',
      calendar: []
    };
  },
  mounted() {
    this.loadDoctors();
  },
  methods: {
    loadDoctors() {
      const data = JSON.parse(localStorage.getItem('doctors') || '[]');
      this.doctors = data;
    },
    loadCalendar() {
      // Placeholder: Randomly generate 5 available slots for selected doctor
      if (!this.selectedDoctorId) return;

      this.calendar = [];
      const today = new Date();
      for (let i = 1; i <= 5; i++) {
        const futureDate = new Date(today);
        futureDate.setDate(today.getDate() + i);
        const dateStr = futureDate.toISOString().split('T')[0];
        this.calendar.push({
          date: dateStr,
          time: '10:00 AM - 11:00 AM'
        });
      }
    }
  }
};
</script>

<style scoped>
.calendar-view {
  border: 1px solid #ddd;
  padding: 15px;
  border-radius: 8px;
  margin-top: 20px;
}

select {
  width: 100%;
  padding: 8px;
  margin: 10px 0;
  border-radius: 4px;
}
</style>
