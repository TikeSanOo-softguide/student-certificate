import axios from "axios";

const isLogin = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
});

isLogin.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

export default isLogin;
