import api from './api';

const authService = {
  register: async (userData) => {
    const response = await api.post('/register/', userData);
    return response.data;
  },

  login: async (email, password) => {
    // Note: SimpleJWT uses 'username' but we want to allow email login.
    // In our backend UserSerializer, we set username = validated_data['username'].
    // For now, we'll assume username is email or we handle it in backend.
    const response = await api.post('/login/', { username: email, password });
    if (response.data.access) {
      localStorage.setItem('access_token', response.data.access);
      localStorage.setItem('refresh_token', response.data.refresh);
    }
    return response.data;
  },

  logout: () => {
    localStorage.clear();
  },

  getCurrentUser: () => {
    const token = localStorage.getItem('access_token');
    if (!token) return null;
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload;
    } catch (e) {
      return null;
    }
  }
};

export default authService;
