import axios from "axios";
import { getToken, logout } from "../services/auth";
import { showNegativeNotify } from "../util/plugins";

export const api = axios.create({
    baseURL: 'http://127.0.0.1:3000',
});

api.interceptors.response.use(
    (res) => res,
    (err) => {
        if (err.response) {
            switch (err.response.status) {
                case 401:
                case 403:
                    logout();
                    break;
                case 500:
                    showNegativeNotify("Desculpe, ocorreu um erro inesperado!");
                    break;
            }
        }
        return Promise.reject(err);
    }
);

api.interceptors.request.use(
    async (config) => {
        config.headers = {
            "Authorization": "Bearer " + getToken(),
        };
        return config;
    },
    (error) => Promise.reject(error)
);

export default api;
