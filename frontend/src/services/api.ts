import axios from "axios";
import { getAccessToken, setAccessToken, type AuthResponse } from "./auth.service";

const api = axios.create({
    baseURL: "http://localhost:5000/api",
    withCredentials: true,
});

api.interceptors.request.use((config) => {
    const token = getAccessToken();

    if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

api.interceptors.response.use(
    (res) => res,
    async (error) => {
        if (error.response?.status === 401 && error.config && !error.config._retry) {
            error.config._retry = true;
            try {
                const refresh = await axios.post<AuthResponse>(
                    "http://localhost:5000/api/auth/refresh",
                    {},
                    { withCredentials: true }
                );

                setAccessToken(refresh.data.accessToken);

                if (error.config.headers) {
                    error.config.headers.Authorization =
                        `Bearer ${refresh.data.accessToken}`;
                }

                return axios(error.config);
            } catch (refreshError) {
                return Promise.reject(refreshError);
            }
        }

        return Promise.reject(error);
    }
);

export default api;