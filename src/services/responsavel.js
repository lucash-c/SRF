import { apiPublic } from "../boot/axios-public";

// Método para solicitar redefinição de senha
export const forgotPassword = async (email) => {
  return await apiPublic.post("/responsavel/forgot-password", {
    email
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

// Método para criar um novo responsável
export const createResponsavel = async (responsavel) => {
  try {
    const response = await apiPublic.post("/responsavel", responsavel);
    return response.data;
  } catch (error) {
    if (error.response) {
      console.error("Erro ao criar responsável:", error.response);
      return error.response;
    }
    console.error("Erro ao criar responsável:", error);
    return null;
  }
};

// Método para editar um responsável existente
export const editResponsavel = async (responsavelId, responsavel) => {
  try {
    const response = await apiPublic.put(`/responsavel/${responsavelId}`, responsavel);
    return response.data;
  } catch (error) {
    if (error.response) {
      console.error("Erro ao editar responsável:", error.response);
      return error.response;
    }
    console.error("Erro ao editar responsável:", error);
    return null;
  }
};
