import axios from 'axios';

const api = axios.create({
  baseURL: 'http://192.168.1.131:3000/api/livros'
});

export default api;