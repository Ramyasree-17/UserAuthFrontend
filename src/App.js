import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5169/api", // 🔥 MUST MATCH Swagger
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
