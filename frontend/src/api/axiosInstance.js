import axios from 'axios';

// Base URL points to Express backend
// In development, package.json "proxy" field handles CORS
const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
});

export default API;
