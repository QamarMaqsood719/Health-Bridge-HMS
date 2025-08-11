<template>
  <div class="stock-alerts">
    <h3>Medicine Stock Alerts</h3>

    <ul v-if="alerts.length">
      <li v-for="alert in alerts" :key="alert.id" :class="alert.type">
        {{ alert.message }}
      </li>
    </ul>

    <p v-else>No alerts. All medicines are in good condition.</p>
  </div>
</template>

<script>
export default {
  name: 'StockAlerts',
  data() {
    return {
      alerts: []
    };
  },
  mounted() {
    this.checkAlerts();
  },
  methods: {
    checkAlerts() {
      const medicines = JSON.parse(localStorage.getItem('medicines') || '[]');
      const now = new Date();

      const result = [];

      medicines.forEach(med => {
        const expiry = new Date(med.expiryDate);
        if (expiry < now) {
          result.push({
            id: med.id,
            message: `${med.name} has expired.`,
            type: 'expired'
          });
        } else if (med.quantity < 5) {
          result.push({
            id: med.id,
            message: `${med.name} is low in stock.`,
            type: 'low-stock'
          });
        }
      });

      this.alerts = result;
    }
  }
};
</script>

<style scoped>
.stock-alerts {
  border: 1px solid #ddd;
  padding: 15px;
  border-radius: 8px;
  background: #fff8f8;
}

ul {
  list-style: none;
  padding: 0;
}

li {
  margin: 8px 0;
  padding: 8px;
  border-radius: 4px;
}

.expired {
  background-color: #ffe6e6;
  color: #e74c3c;
  font-weight: bold;
}

.low-stock {
  background-color: #fff3cd;
  color: #f39c12;
  font-weight: bold;
}
</style>
