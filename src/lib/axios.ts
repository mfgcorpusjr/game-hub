import axios from "axios";

const api = axios.create({
  baseURL: "https://api.rawg.io/api",
  withCredentials: true,
  params: {
    key: import.meta.env.API_KEY,
  },
});

export default api;
