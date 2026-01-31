import { api } from "../boot/axios";
import { showNegativeNotify, showPositiveNotify } from "src/util/plugins";
import { LocalStorage } from "quasar";

// Método para buscar pacientes
export async function fetchPatients(pagination, search, check) {
  try {
    const response = await api.get("/paciente", {
      params: {
        page: pagination.value.page,
        limit: pagination.value.rowsPerPage,
        search: search.value,
        ResponsavelId: check.value ? LocalStorage.getItem("@SRF/USER").id : null,
      }
    });

    return response;
  } catch (error) {
    console.error("Erro ao buscar pacientes: ", error);
    showNegativeNotify("Erro ao carregar pacientes");
    throw error;
  }
}

// Método para criar um novo paciente
export async function createPatient(patient) {
  try {
    const response = await api.post("/paciente", patient);

    showPositiveNotify("Paciente criado com sucesso");

    return response.data;
  } catch (error) {
    console.error("Erro ao criar paciente: ", error);
    showNegativeNotify("Erro ao criar paciente");
    throw error;
  }
}

// Método para editar um paciente existente
export async function editPatient(patient) {

  try {
    const response = await api.put(`/paciente/${patient.id}`, patient);

    showPositiveNotify("Paciente atualizado com sucesso");

    return response.data;
  } catch (error) {
    console.error("Erro ao atualizar paciente: ", error);
    showNegativeNotify("Erro ao atualizar paciente");
    throw error;
  }
}
