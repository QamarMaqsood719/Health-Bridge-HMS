import Vue from 'vue';
import Router from 'vue-router';

// Layouts
import AdminLayout from '../layouts/AdminLayout.vue';
import DoctorLayout from '../layouts/DoctorLayout.vue';
import PatientLayout from '../layouts/PatientLayout.vue';

// Auth Pages
import LoginPage from '../views/auth/LoginPage.vue';
import RegisterPage from '../views/auth/RegisterPage.vue';

// Dashboards
import AdminDashboard from '../views/dashboard/AdminDashboard.vue';
import DoctorDashboard from '../views/dashboard/DoctorDashboard.vue';
import PatientDashboard from '../views/dashboard/PatientDashboard.vue';

// Admin Pages
import AdminPatients from '../views/admin/patients/AdminPatients.vue';
import AdminAddPatient from '../views/admin/patients/AdminAddPatient.vue';
import EditPatientPage from '../views/admin/patients/EditPatientPage.vue';

import AdminDoctors from '../views/admin/doctors/AdminDoctors.vue';
import AddDoctor from '../views/admin/doctors/AddDoctor.vue';

import AdminAppointments from '../views/admin/appointments/AdminAppointments.vue';
import AppointmentDetails from '../views/admin/appointments/AppointmentDetails.vue';

import AdminBilling from '../views/admin/billing/AdminBilling.vue';

import AdminMedicine from '../views/admin/medicines/AdminMedicine.vue';
import MedicineCreate from '../views/admin/medicines/MedicineCreate.vue';
import MedicineEdit from '../views/admin/medicines/MedicineEdit.vue';

import GenerateBill from '../views/admin/billing/GenerateBill.vue';
import ExportBill from '../views/admin/billing/ExportBill.vue';
import ExportPrescription from '../views/admin/billing/ExportPrescription.vue';



// Doctor Pages
import DoctorPrescriptions from '../views/doctors/DoctorPrescriptions.vue';
import DoctorPatients from '../views/doctors/DoctorPatient.vue';
// import DoctorNotifications from '../views/notifications/DoctorNotifications.vue';
import DoctorAppointments from '../views/doctors/DoctorAppointments.vue';

// Patient Pages
// import PatientAppointments from '../views/appointments/PatientAppointments.vue';
import PatientAppointments from '../views/patients/PatientAppointments.vue';
import PatientPrescriptions from '../views/prescriptions/PatientPrescriptions.vue';
import MyMedicalHistory from '../views/patients/MyMedicalHistory.vue';
import BookAppointment from '../views/patients/BookAppointment.vue'

Vue.use(Router);

const router = new Router({
  mode: 'history',
  routes: [
    // Public routes
    { path: '/', component: RegisterPage },
    { path: '/login', component: LoginPage },
    { path: '/register', component: RegisterPage },

    // Admin routes
    {
  path: '/admin',
  component: AdminLayout,
  children: [
    { path: 'dashboard', component: AdminDashboard },
    // Patients
    { path: 'patients', component: AdminPatients },
    { path: 'patients/add', component: AdminAddPatient },
    { path: 'patients/edit/:id', component: EditPatientPage, props: true },
    // Doctors
    { path: 'doctors', component: AdminDoctors },
    { path: 'doctors/add', component: AddDoctor },
    // Medicines
    { path: 'medicines', component: AdminMedicine },
    { path: 'medicines/create', component: MedicineCreate },
    { path: 'medicines/:id', component: MedicineEdit, props: true },
    // Appointments
    { path: 'appointments', component: AdminAppointments },
    { path: 'appointments/:id', component: AppointmentDetails, props: true },
    // Billing
    { path: 'billing', component: AdminBilling },
    { path: 'billing/:id/generate', component: GenerateBill, props: true },
    { path: 'billing/:id/export', component: ExportBill, props: true },
    { path: 'billing/:id/prescription', component: ExportPrescription, props: true },
  ]
},

    // Doctor routes
    {
      path: '/doctor',
      component: DoctorLayout,
      children: [
        { path: 'dashboard', component: DoctorDashboard },
        { path: 'prescriptions', component: DoctorPrescriptions },
        { path: 'patients', component: DoctorPatients },
        // { path: 'notifications', component: DoctorNotifications },
        { path: 'appointments', component: DoctorAppointments },
        {
      path: 'appointments/:id/prescription',
      name: 'DoctorPrescription',
      component: DoctorPrescriptions,
      props: true
    }
        
      ]
    },

    // Patient routes
    {
      path: '/patient',
      component: PatientLayout,
      children: [
        { path: 'dashboard', component: PatientDashboard },
        { path: 'appointments', component: PatientAppointments },
        { path: 'prescriptions', component: PatientPrescriptions },
        { path: 'history', component: MyMedicalHistory },
        {path: 'book', component: BookAppointment},
      ]
    }
  ]
});


// Route Guard
router.beforeEach((to, from, next) => {
  const publicPages = ['/', '/login', '/register'];
  const isLoggedIn = localStorage.getItem('loggedIn') === 'true';
  const user = JSON.parse(localStorage.getItem('user'));

  // Redirect unauthenticated users
  if (!publicPages.includes(to.path) && !isLoggedIn) {
    return next('/login');
  }

  // If already logged in and trying to visit login/register, redirect to dashboard
  if (
  (to.path === '/login' || to.path === '/register' || to.path === '/') &&
  isLoggedIn &&
  user?.role
) {
  const targetDashboard = `/${user.role}/dashboard`;
  if (to.path !== targetDashboard) {
    return next(targetDashboard);
  } else {
    return next(); // avoid redundant navigation
  }
}


  next();
});

export default router;
