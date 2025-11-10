import axios from "axios";

const axiosClient = axios.create({
  baseURL: "http://localhost:5000", // backend base URL
  withCredentials: true, // send cookies for JWT
});

axiosClient.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      window.location.href = "/login";
    }
    return Promise.reject(err);
  }
);

export default axiosClient;
