<template>
  <q-page class="flex">
    <div class="q-pa-md" style="width: 100%">
      <q-table
        bordered
        title="Lista de Atendimentos"
        :rows="filteredRows"
        :columns="columns"
        row-key="nome"
        :pagination="pagination"
        :rows-per-page-options="[0]"
        @row-click="(_, row) => openPatientDetails(row)"
        :loading="loading"
      >
        <template v-slot:top>
          <div class="row q-gutter-sm full-width justify-between">
            <q-input
              class="input-search"
              dense
              filled
              round
              label="Nome ou Cartão SUS..."
              v-model="search"
            >
              <template v-slot:after>
                <q-btn
                  dense
                  round
                  color="secondary"
                  size="md"
                  :icon="search ? 'close' : 'search'"
                  @click="search = ''"
                />
              </template>

              <q-tooltip :delay="500">
                Pesquise através do nome do paciente ou cartão SUS
              </q-tooltip>
            </q-input>

            <q-toggle
              v-model="check"
              checked-icon="check"
              color="secondary"
              label="Ver somente meus atendimentos"
              unchecked-icon="clear"
            />

            <q-btn
              color="secondary"
              dense
              icon="add"
              label="Novo Paciente"
              @click="showAddModal = true"
              style="padding: 10px"
            >
              <q-tooltip :delay="500">
                Criar novo cadastro de paciente
              </q-tooltip>
            </q-btn>
          </div>
        </template>

        <template v-slot:body-cell-estado="props">
          <q-td align="center">
            <q-badge rounded :color="getBadgeColor(props.row.estado)" />
          </q-td>
        </template>

        <template v-slot:pagination="scope">
          <q-btn
            v-if="scope.pagesNumber > 2"
            icon="first_page"
            color="grey-8"
            round
            dense
            flat
            :disable="scope.isFirstPage"
            @click="firstPage"
          />

          <q-btn
            icon="chevron_left"
            color="grey-8"
            round
            dense
            flat
            @click="prevPage"
          />

          <q-btn
            icon="chevron_right"
            color="grey-8"
            round
            dense
            flat
            @click="nextPage"
          />

          <q-btn
            v-if="scope.pagesNumber > 2"
            icon="last_page"
            color="grey-8"
            round
            dense
            flat
            :disable="scope.isLastPage"
            @click="lastPage"
          />
        </template>
      </q-table>

      <!-- Modal para adicionar paciente -->
      <AddPatientModal v-model:show="showAddModal" />

      <!-- Modal de detalhes do paciente -->
      <PatientDetailsModal
        v-model:show="showDetailsModal"
        :patientProps="selectedPatient"
        @showModalValue="handleShowModalValue"
        @savePatient="handleSavePatient"
        @refreshData="refreshData"
      />
    </div>
  </q-page>
</template>

<script>
import { ref, computed, onMounted, watch } from "vue";
import { LocalStorage } from "quasar";
import AddPatientModal from "../components/AddPatientModal.vue";
import PatientDetailsModal from "../components/PatientDetailsModal.vue";
import { editPatient, fetchPatients } from "src/services/pacient";
import { formatDistanceToNow } from "date-fns";
import { ptBR } from "date-fns/locale";

export default {
  components: {
    AddPatientModal,
    PatientDetailsModal,
  },
  setup() {
    const columns = [
      {
        name: "estado",
        label: "Estado",
        align: "center",
        field: "estado",
        sortable: true,
      },
      {
        name: "nome",
        label: "Nome",
        align: "center",
        field: "nome",
        sortable: true,
      },
      {
        name: "sus",
        label: "Identificação SUS",
        field: "sus",
        align: "center",
        sortable: true,
      },
      {
        name: "data",
        label: "Data",
        align: "center",
        field: (row) =>
          formatDistanceToNow(new Date(row.data), {
            addSuffix: true,
            locale: ptBR,
          }),
        sortable: true,
      },
      {
        name: "Responsavel",
        label: "Responsável",
        align: "center",
        field: (row) => row.Responsavel?.nome, // Aqui pegamos o 'nome' do objeto 'responsavel'
        sortable: true,
      },
    ];

    const rows = ref([]);
    const loading = ref(false);
    const search = ref("");
    const check = ref(false);
    const responsavel = LocalStorage.getItem("@SRF/USER").nome;
    const showAddModal = ref(false);
    const showDetailsModal = ref(false);
    const selectedPatient = ref({});
    const pagination = ref({
      page: 1,
      rowsPerPage: 10, // Ou o número de linhas que você deseja por página
      rowsNumber: 0,
      sortBy: "desc",
      descending: false,
    });

    const pagesNumber = computed(() =>
      Math.ceil(pagination.value.rowsNumber / pagination.value.rowsPerPage)
    );

    const refreshData = async () => {
      loading.value = true;
      const result = await fetchPatients(pagination, search, check);
      pagination.value.rowsNumber = result.data.total;
      rows.value = result?.data?.patients || [];
      loading.value = false;
    };

    // Chamar a API quando o componente for montado
    onMounted(async () => {
      await refreshData();
    });

    // Atualizar os dados sempre que a página, pesquisa ou filtro mudar
    watch([pagination, search, check], async () => {
      await refreshData();
    });

    // Filtragem no frontend apenas com os dados paginados
    const filteredRows = computed(() => {
      return rows.value.filter((row) => {
        const matchesSearch = search.value
          ? row.nome.toLowerCase().includes(search.value.toLowerCase()) ||
            row.sus
              .replace(/\s+/g, "")
              .includes(search.value.replace(/\s+/g, ""))
          : true;
        return matchesSearch;
      });
    });

    const openPatientDetails = (row) => {
      selectedPatient.value = row;
      showDetailsModal.value = true;
    };

    const getBadgeColor = (estado) => {
      switch (estado) {
        case 1:
          return "yellow";
        case 2:
          return "red";
        case 3:
          return "green";
        default:
          return "gray";
      }
    };

    const handleShowModalValue = (value) => {
      showDetailsModal.value = value;
    };

    const handleSavePatient = async (updatedPatient) => {
      selectedPatient.value = updatedPatient;

      await editPatient(updatedPatient);
      refreshData();
    };

    const firstPage = () => {
      if (pagination.value.page !== 1) {
        pagination.value.page = 1;
        refreshData();
      }
    };

    const prevPage = () => {
      if (pagination.value.page > 1) {
        pagination.value.page -= 1;
        refreshData();
      }
    };

    const nextPage = () => {
      if (pagination.value.page < pagesNumber.value) {
        pagination.value.page += 1;
        refreshData();
      }
    };

    const lastPage = () => {
      if (pagination.value.page !== pagesNumber.value) {
        pagination.value.page = pagesNumber.value;
        refreshData();
      }
    };

    return {
      showModal: false,
      columns,
      rows,
      search,
      check,
      filteredRows,
      pagination,
      getBadgeColor,
      showAddModal,
      showDetailsModal,
      selectedPatient,
      openPatientDetails,
      fetchPatients,
      refreshData,
      handleShowModalValue,
      handleSavePatient,
      firstPage,
      prevPage,
      nextPage,
      lastPage,
      pagesNumber,
      loading,
    };
  },
};
</script>
