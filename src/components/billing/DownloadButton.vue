<template>
  <div class="download-button">
    <button @click="downloadExcel">Download Excel</button>
  </div>
</template>

<script>
export default {
  name: 'DownloadButton',
  props: {
    data: {
      type: Array,
      required: true
    },
    fileName: {
      type: String,
      default: 'download'
    }
  },
  methods: {
    downloadExcel() {
      const csvContent = this.generateCSV();
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.setAttribute('download', `${this.fileName}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    },
    generateCSV() {
      if (!this.data.length) return '';

      const keys = Object.keys(this.data[0]);
      const header = keys.join(',');
      const rows = this.data.map(item => keys.map(k => `"${item[k]}"`).join(','));
      return [header, ...rows].join('\n');
    }
  }
};
</script>

<style scoped>
.download-button button {
  padding: 8px 12px;
  cursor: pointer;
  background-color: #3498db;
  color: white;
  border: none;
  border-radius: 4px;
}

.download-button button:hover {
  background-color: #2980b9;
}
</style>
