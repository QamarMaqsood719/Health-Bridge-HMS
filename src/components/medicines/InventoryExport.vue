<template>
  <div class="inventory-export">
    <h3>Export Medicine Inventory</h3>
    <button @click="exportInventory">Download as Excel</button>
  </div>
</template>

<script>
// Using vue-json-excel (or placeholder logic for export)
export default {
  name: 'InventoryExport',
  methods: {
    exportInventory() {
      const medicines = JSON.parse(localStorage.getItem('medicines') || '[]');

      let csv = 'Name,Quantity,Expiry Date\n';
      medicines.forEach(med => {
        csv += `${med.name},${med.quantity},${med.expiryDate}\n`;
      });

      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.setAttribute('download', 'medicine_inventory.csv');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  }
};
</script>

<style scoped>
.inventory-export {
  border: 1px solid #ddd;
  padding: 15px;
  margin-top: 20px;
  border-radius: 8px;
  background: #f9f9f9;
}

button {
  padding: 8px 12px;
  background-color: #3498db;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
</style>
