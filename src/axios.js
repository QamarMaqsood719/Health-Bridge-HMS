  import axios from 'axios';

  const instance = axios.create({
    // baseURL: 'https://f091142f017b.ngrok-free.app/api',
    baseURL: 'http://192.168.12.187:8000/api',
    timeout: 5000,
    headers: {
    'Accept': 'application/json',
  }
  });

  instance.interceptors.request.use(config => {
    const token = localStorage.getItem('token');  
    console.log("Sending token:", token);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  }, error => Promise.reject(error));

  console.log('Axios Base URL:', instance.defaults.baseURL);



  instance.interceptors.response.use(
    response => response,
    error => {
      const originalRequest = error.config;
      const isAuthRoute = originalRequest.url.includes('/login') || originalRequest.url.includes('/register');

      if (error.response && error.response.status === 401 && !isAuthRoute) {
        console.log('Unauthorized access - logging out');
        localStorage.clear();
        window.location.href = '/login';
      }

      return Promise.reject(error);
    }
  );

  export default instance;
