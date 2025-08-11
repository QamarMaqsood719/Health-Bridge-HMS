<template>
  <div class="billing-dashboard">
    <!-- Header -->
    <div class="mb-4 text-center">
      <h2 class="text-primary">Billing Management</h2>
      <p class="text-muted">Logged in as <strong>{{ user.name }}</strong> ({{ user.role }})</p>
    </div>

    <!-- Summary Cards -->
    <div class="row g-4 mb-4">
      <div class="col-md-3" v-for="card in billingSummary" :key="card.title">
        <div class="card shadow-sm border-0 h-100">
          <div class="card-body d-flex align-items-center">
            <div class="icon-wrapper bg-light rounded-circle p-3 me-3">
              <i :class="card.icon + ' fa-2x text-primary'"></i>
            </div>
            <div>
              <h5 class="card-title mb-1">{{ card.title }}</h5>
              <p class="card-text text-muted">{{ card.value }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Add Bill Button -->
    <div class="text-end mb-3">
      <button class="btn btn-primary" @click="openModal()">
        <i class="fas fa-plus me-1"></i> Add Bill
      </button>
    </div>

    <!-- Bills Table -->
    <div class="card shadow-sm border-0">
      <div class="card-header bg-white">
        <h5 class="mb-0 text-primary">Recent Billing Records</h5>
      </div>
      <div class="card-body p-0">
        <table class="table table-hover mb-0">
          <thead class="table-light">
            <tr>
              <th>Patient</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(bill, index) in billingData" :key="bill.id">
              <td>{{ bill.patient }}</td>
              <td>Rs {{ bill.amount }}</td>
              <td>
                <span :class="bill.status === 'Paid' ? 'text-success' : 'text-danger'">
                  {{ bill.status }}
                </span>
              </td>
              <td>{{ bill.date }}</td>
              <td>
                <button class="btn btn-sm btn-info me-1" @click="viewBill(bill)">
                  <i class="fas fa-eye"></i>
                </button>
                <button class="btn btn-sm btn-warning me-1" @click="openModal(bill)">
                  <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-sm btn-danger" @click="deleteBill(index)">
                  <i class="fas fa-trash-alt"></i>
                </button>
              </td>
            </tr>
            <tr v-if="billingData.length === 0">
              <td colspan="5" class="text-center text-muted">No billing records found.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Modal -->
    <div class="modal fade" id="billModal" tabindex="-1">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">{{ isEdit ? 'Edit Bill' : 'Add Bill' }}</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
          </div>
          <div class="modal-body">
            <form @submit.prevent="saveBill">
              <div class="mb-3">
                <label>Patient</label>
                <input v-model="form.patient" class="form-control" required />
              </div>
              <div class="mb-3">
                <label>Amount</label>
                <input v-model.number="form.amount" type="number" class="form-control" required />
              </div>
              <div class="mb-3">
                <label>Status</label>
                <select v-model="form.status" class="form-select">
                  <option value="Paid">Paid</option>
                  <option value="Pending">Pending</option>
                </select>
              </div>
              <div class="mb-3">
                <label>Date</label>
                <input v-model="form.date" type="date" class="form-control" required />
              </div>
              <div class="text-end">
                <button type="submit" class="btn btn-success">{{ isEdit ? 'Update' : 'Add' }}</button>
                <button type="button" class="btn btn-secondary ms-2" data-bs-dismiss="modal">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<script>
import * as bootstrap from 'bootstrap';  // ✅ FIXED import

export default {
  name: 'BillingPage',
  data() {
    return {
      user: JSON.parse(localStorage.getItem('user')) || { name: 'Admin', role: 'admin' },
      billingData: [],
      form: { id: null, patient: '', amount: 0, status: 'Paid', date: '' },
      isEdit: false
    };
  },
  computed: {
    billingSummary() {
      const total = this.billingData.length;
      const paid = this.billingData.filter(b => b.status === 'Paid').length;
      const pending = total - paid;
      const revenue = this.billingData.reduce((sum, b) => b.status === 'Paid' ? sum + b.amount : sum, 0);
      return [
        { title: 'Total Bills', value: total, icon: 'fas fa-file-invoice' },
        { title: 'Pending Payments', value: pending, icon: 'fas fa-clock' },
        { title: 'Paid Bills', value: paid, icon: 'fas fa-check-circle' },
        { title: 'Revenue', value: `Rs ${revenue}`, icon: 'fas fa-dollar-sign' }
      ];
    }
  },
  methods: {
    loadBills() {
      const data = JSON.parse(localStorage.getItem('bills')) || [];
      this.billingData = data;
    },
    saveBill() {
      if (this.isEdit) {
        const index = this.billingData.findIndex(b => b.id === this.form.id);
        if (index !== -1) {
          this.billingData.splice(index, 1, { ...this.form });
        }
      } else {
        this.form.id = Date.now();
        this.billingData.push({ ...this.form });
      }
      localStorage.setItem('bills', JSON.stringify(this.billingData));
      this.resetForm();
      this.closeModal();
    },
    deleteBill(index) {
      if (confirm('Delete this bill?')) {
        this.billingData.splice(index, 1);
        localStorage.setItem('bills', JSON.stringify(this.billingData));
      }
    },
    viewBill(bill) {
      alert(`Patient: ${bill.patient}\nAmount: Rs ${bill.amount}\nStatus: ${bill.status}\nDate: ${bill.date}`);
    },
    openModal(bill = null) {
      if (bill) {
        this.form = { ...bill };
        this.isEdit = true;
      } else {
        this.resetForm();
      }
      new bootstrap.Modal(document.getElementById('billModal')).show();
    },
    closeModal() {
      bootstrap.Modal.getInstance(document.getElementById('billModal')).hide();
    },
    resetForm() {
      this.form = { id: null, patient: '', amount: 0, status: 'Paid', date: '' };
      this.isEdit = false;
    }
  },
  mounted() {
    this.loadBills();
  }
};
</script>

<style scoped>
.billing-dashboard {
  padding: 20px;
  background-color: #f5f9fc;
  min-height: calc(100vh - 70px);
}
.icon-wrapper {
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #e3f2fd;
}
.card-title {
  font-size: 1rem;
  font-weight: 600;
}
</style>
