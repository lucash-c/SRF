import axios from "axios";
import { showNegativeNotify } from "src/util/plugins";

export const apiPublic = axios.create({
    baseURL:'http://127.0.0.1:3000',
});

apiPublic.interceptors.response.use(
    (res) => res,
    (err) => {
        if (err.response) {
            switch (err.response.status) {
                case 500:
                    showNegativeNotify("Desculpe, ocorreu um erro inesperado!");
                    break;
            }
        }
        return Promise.reject(err);
    }
);

export default apiPublic;
