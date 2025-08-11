import Vue from 'vue';
import Vuex from 'vuex';
import axios from '../axios';  // Your axios.js file

Vue.use(Vuex);

// ✅ Safe JSON parse for 'user'
let storedUser = localStorage.getItem('user');
let user = null;
try {
  if (storedUser) {
    user = JSON.parse(storedUser);
  }
} catch (e) {
  console.error("Invalid JSON in localStorage for 'user'", e);
  localStorage.removeItem('user');  // Optional: remove invalid data
}

export default new Vuex.Store({
  state: {
    user: user,  // ✅ safe user now
    isAdminInitialized: false,
  },
  mutations: {
    SET_USER(state, payload) {
      state.user = payload;
    },
    LOGOUT(state) {
      state.user = null;
    },
    SET_ADMIN_INIT(state, payload) {
      state.isAdminInitialized = payload;
    },
  },
  actions: {
    initializeAdmin({ commit }) {
      commit('SET_ADMIN_INIT', true);
      return Promise.resolve();
    },

    async register(_, userData) {
      try {
        await axios.post('/register', userData);
      } catch (error) {
        throw new Error(error.response?.data?.message || 'Registration failed.');
      }
    },

    async login({ commit }, credentials) {
      try {
        const res = await axios.post('/login', credentials);
        const { access_token, user } = res.data.data;

        localStorage.setItem('token', access_token);
        localStorage.setItem('user', JSON.stringify(user));
        localStorage.setItem('loggedIn', 'true');

        commit('SET_USER', user);
        return user;
      } catch (error) {
        throw new Error(error.response?.data?.message || 'Login failed.');
      }
    },

    logout({ commit }) {
      localStorage.clear();
      commit('LOGOUT');
    },
  },
  getters: {
    isAuthenticated: state => !!state.user,
    userRole: state => state.user?.role,
  },
});
