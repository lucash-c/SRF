import { LocalStorage } from "quasar";
import { TOKEN_STORAGE } from "../variables/LocalStorage";
import { apiPublic } from "../boot/axios-public";

export const isValidToken = () => {
  return getToken() != null;
};

export const getToken = () => {
  return LocalStorage.getItem(TOKEN_STORAGE);
};

export const setToken = (token) => {
  LocalStorage.set(TOKEN_STORAGE, token);
};

export const logout = () => {
  LocalStorage.clear();
  location.href = "/";
};

export const loginService = async (email, senha) => {
  return await apiPublic.post("/auth/login", {
    email,
    senha,
  }).then((response) => {
    return response;
  }).catch((error) => {
    if (error.response) {
      return error.response;
    }
    console.log({ error });
    return null;
  });
};

