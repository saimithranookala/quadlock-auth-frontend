import axios from "axios";

const api = axios.create({
  baseURL: "https://quadlock-auth-system.onrender.com",
  withCredentials: true
});

export default api;
