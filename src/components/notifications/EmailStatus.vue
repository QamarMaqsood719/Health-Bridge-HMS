<template>
  <div class="email-status">
    <h3>Email Notifications</h3>
    <ul>
      <li v-for="(email, index) in emails" :key="index">
        {{ email.subject }} - <strong>{{ email.status }}</strong>
      </li>
    </ul>
    <p v-if="emails.length === 0">No emails sent yet.</p>
  </div>
</template>

<script>
export default {
  name: 'EmailStatus',
  data() {
    return {
      emails: [
        { subject: 'Appointment Confirmation', status: 'Sent' },
        { subject: 'Billing Invoice', status: 'Delivered' }
        // This can be dynamic later via props or Vuex
      ]
    };
  }
};
</script>

<style scoped>
.email-status {
  border: 1px solid #ccc;
  padding: 15px;
  border-radius: 8px;
  background: #fafafa;
  margin-top: 20px;
}

.email-status ul {
  list-style: none;
  padding: 0;
}

.email-status li {
  padding: 5px 0;
}
</style>
