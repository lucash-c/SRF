<template>
  <q-dialog :model-value="show" @update:model-value="updateShow" persistent>
    <q-card class="q-pa-md" style="width: 40vw; height: 90vh; max-width: 100%">
      <!-- Botão de Fechar no canto superior direito -->
      <q-btn
        icon="close"
        flat
        dense
        style="top: 0; right: 0; position: absolute; z-index: 1"
        @click="onTryClose"
      />

      <!-- Abas para as categorias -->
      <q-tabs v-model="activeTab" class="q-mb-md">
        <q-tab name="dadosPessoais" label="Dados Pessoais" />
        <q-tab name="endereco" label="Endereço" />
        <q-tab name="ubs" label="UBS" />
        <q-tab name="condicoesSaude" label="Condições de Saúde" />
        <q-tab name="atencaoPrimaria" label="Atenção Primária" />
      </q-tabs>

      <q-separator />

      <!-- Conteúdo da aba Dados Pessoais -->
      <div v-if="activeTab === 'dadosPessoais'">
        <q-card-section>
          <div class="text-h6 q-mb-md">Dados Pessoais</div>
          <q-input
            v-model="patient.nome"
            label="Nome"
            dense
            filled
            class="q-mb-md"
          />
          <q-input
            v-model="patient.sus"
            label="Cartão SUS"
            dense
            filled
            class="q-mb-md"
          />
          <q-input
            v-model="patient.dataNascimento"
            label="Data de Nascimento"
            type="date"
            dense
            filled
            class="q-mb-md"
            @blur="calcularIdade"
          />
          <q-input
            v-model="idade"
            label="Idade"
            dense
            filled
            class="q-mb-md"
            readonly
          />
          <q-select
            v-model="patient.sexo"
            :options="['Masculino', 'Feminino']"
            label="Sexo"
            dense
            filled
            class="q-mb-md"
          />
          <q-input
            v-model="patient.celular"
            label="Celular"
            mask="(##) #####-####"
            dense
            filled
            class="q-mb-md"
          />
          <q-input
            v-model="patient.celularRecados"
            label="Celular para Recados"
            mask="(##) #####-####"
            dense
            filled
            class="q-mb-md"
          />
          <q-input
            v-model="patient.telefone"
            label="Telefone"
            mask="(##) ####-####"
            dense
            filled
            class="q-mb-md"
          />
          <q-input
            v-model="patient.dataCadastro"
            label="Data do Cadastro"
            type="date"
            dense
            filled
            class="q-mb-md"
          />
        </q-card-section>
      </div>

      <!-- Conteúdo da aba Endereço -->
      <div v-if="activeTab === 'endereco'">
        <q-card-section>
          <div class="text-h6 q-mb-md">Endereço</div>
          <q-input
            v-model="patient.cep"
            label="CEP"
            mask="##.###-###"
            dense
            filled
            class="q-mb-md"
            @change="autoFillAddress"
          />
          <q-input
            v-model="patient.logradouro"
            label="Logradouro"
            dense
            filled
            class="q-mb-md"
          />
          <q-input
            v-model="patient.numero"
            label="Número"
            dense
            filled
            class="q-mb-md"
          />
          <q-input
            v-model="patient.bairro"
            label="Bairro"
            dense
            filled
            class="q-mb-md"
          />
          <q-input
            v-model="patient.cidade"
            label="Cidade"
            dense
            filled
            class="q-mb-md"
          />
          <q-input
            v-model="patient.uf"
            label="Estado"
            dense
            filled
            class="q-mb-md"
          />
          <q-input
            v-model="patient.complemento"
            label="Complemento"
            dense
            filled
            class="q-mb-md"
          />
        </q-card-section>
      </div>

      <!-- Conteúdo da aba UBS -->
      <div v-if="activeTab === 'ubs'">
        <q-card-section>
          <div class="text-h6 q-mb-md">Unidade Básica de Saúde</div>
          <q-input
            v-model="patient.nomeUBS"
            label="Nome da UBS"
            dense
            filled
            class="q-mb-md"
          />
          <q-input
            v-model="patient.acsResponsavel"
            label="ACS Responsável"
            dense
            filled
            class="q-mb-md"
          />
        </q-card-section>
      </div>

      <!-- Conteúdo da aba Condições de Saúde -->
      <div v-if="activeTab === 'condicoesSaude'">
        <q-card-section>
          <div class="text-h6 q-mb-md">Condições de Saúde</div>
          <q-input
            v-model="patient.diagnosticoClinico"
            label="Diagnóstico Clínico"
            dense
            filled
            type="textarea"
            autogrow
            class="q-mb-md"
          />
          <q-input
            v-model="patient.comorbidadesAssociadas"
            label="Comorbidades Associadas"
            dense
            filled
            type="textarea"
            autogrow
            class="q-mb-md"
          />
          <q-input
            v-model="patient.ultimaInternacao"
            label="Última Internação"
            type="date"
            dense
            filled
            class="q-mb-md"
          />
          <q-input
            v-model="patient.medicoResponsavel"
            label="Médico Responsável"
            dense
            filled
            class="q-mb-md"
          />
          <q-select
            v-model="patient.nivelPrioridade"
            :options="[
              { label: 'Alta', value: 1, color: 'red' },
              { label: 'Média', value: 2, color: 'yellow' },
              { label: 'Baixa', value: 3, color: 'orange' },
            ]"
            label="Nível de Prioridade"
            dense
            filled
            class="q-mb-md"
          />
        </q-card-section>
      </div>

      <!-- Conteúdo da aba Atenção Primária -->
      <div v-if="activeTab === 'atencaoPrimaria'">
        <q-card-section>
          <div class="text-h6 q-mb-md">
            Sessão Exclusiva para Atenção Primária
          </div>
          <q-select
            v-model="patient.motivosProcura"
            :options="[
              'Dor',
              'Incapacidade de realizar AVDS',
              'Condições osteomusculares',
              'Condições neurológicas',
              'Condições uroginecológicas',
              'Condições cardiovasculares',
              'Condições respiratórias',
              'Condições oncológicas',
              'Pediatria',
              'Deficiências múltiplas',
            ]"
            label="Motivos da Procura pelo Serviço de Saúde"
            dense
            multiple
            class="q-mb-md"
            filled
          />
          <q-input
            v-model="patient.queixaPaciente"
            label="Queixa do Paciente"
            dense
            filled
            type="textarea"
            autogrow
            class="q-mb-md"
          />
          <q-input
            v-model="patient.principaisAchados"
            label="Principais Achados do Exame Físico"
            dense
            filled
            type="textarea"
            autogrow
            class="q-mb-md"
          />
          <q-input
            v-model="patient.testesRealizados"
            label="Testes Padronizados Realizados"
            dense
            filled
            type="textarea"
            autogrow
            class="q-mb-md"
          />
          <q-input
            v-model="patient.condicaoFuncional"
            label="Condição Funcional do Paciente"
            dense
            filled
            type="textarea"
            autogrow
            class="q-mb-md"
          />
          <q-input
            v-model="patient.fatoresAmbientais"
            label="Fatores Ambientais e Pessoais"
            dense
            filled
            type="textarea"
            autogrow
            class="q-mb-md"
          />
          <q-input
            v-model="patient.diagnosticoFisioterapeutico"
            label="Diagnóstico Fisioterapêutico"
            dense
            filled
            type="textarea"
            autogrow
            class="q-mb-md"
          />
          <q-select
            v-model="patient.atividadesParticipa"
            :options="[
              'Grupo de caminhada MOVA-SE',
              'Grupo de dor crônica Menos dor mais saúde',
              'Grupo funcional Peso saudável',
              'Geração Esporte',
              'Outro',
              'Não participa de nenhuma atividade ou grupo',
            ]"
            label="Atividades em Grupo que o Paciente Participa"
            dense
            filled
            multiple
            class="q-mb-md"
          />
        </q-card-section>
      </div>

      <!-- Botões no rodapé -->
      <q-separator />
      <div class="q-gutter-md q-mt-md" style="text-align: right">
        <!-- Botão Deletar -->
        <q-btn
          label="Deletar"
          color="negative"
          icon="delete"
          @click="deletePatient"
        />

        <!-- Botão Salvar/Fechar -->
        <q-btn
          v-if="hasChanges"
          label="Salvar"
          color="primary"
          icon="save"
          @click="savePatient"
        />
        <q-btn v-else label="Fechar" flat @click="closeDialog" />
      </div>
    </q-card>
  </q-dialog>

  <!-- Diálogo de confirmação ao fechar com mudanças não salvas -->
  <q-dialog v-model="showConfirmDialog" persistent>
    <q-card>
      <q-card-section>
        <div class="text-h6">Você deseja salvar as alterações?</div>
      </q-card-section>

      <q-card-actions align="right">
        <q-btn flat label="Não" color="negative" @click="discardChanges" />
        <q-btn flat label="Sim" color="primary" @click="confirmSave" />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>


<script>
import {
  differenceInYears,
  differenceInMonths,
  differenceInDays,
} from "date-fns";

import { ref } from "vue";

export default {
  name: "PatientDetailsModal",
  props: {
    show: Boolean,
    patientProps: Object,
  },
  emits: ["showModalValue", "savePatient", "refreshData"],
  data() {
    return {
      activeTab: "dadosPessoais",
      originalPatient: ref({}),
      idade: "",
      showConfirmDialog: false,
      patient: ref({}),
    };
  },
  mounted() {
    this.patient = this.patientProps;
  },

  watch: {
    patientProps: {
      immediate: false,
      handler(newPatient) {
        // Atualiza `originalPatient` e recalcula a idade sempre que o paciente mudar
        this.originalPatient = JSON.parse(JSON.stringify(newPatient));
        this.patient = this.patientProps;
        this.calcularIdade();
      },
    },
  },

  computed: {
    hasChanges() {
      let patientCleaned = JSON.stringify(this.cleanObject(this.patient));
      let originalPatientCleaned = JSON.stringify(
        this.cleanObject(this.originalPatient)
      );

      return patientCleaned !== originalPatientCleaned;
    },
  },
  methods: {
    cleanObject(obj) {
      let cleanedObj = {};
      for (let key in obj) {
        if (typeof obj[key] === "string") {
          cleanedObj[key] = obj[key].trim();
        } else {
          cleanedObj[key] = obj[key];
        }
      }
      return cleanedObj;
    },
    updateShow(value) {
      this.$emit("showModalValue", value); // Continua emitindo o valor para o modal
    },
    closeDialog() {
      if (this.hasChanges) {
        this.showConfirmDialog = true; // Exibe o diálogo de confirmação antes de fechar
      } else {
        this.$emit("showModalValue", false); // Fecha o modal se não houver mudanças
      }
    },
    confirmSave() {
      this.savePatient();
    },
    discardChanges() {
      this.patient = JSON.parse(JSON.stringify(this.originalPatient)); // Restaura o paciente original
      this.showConfirmDialog = false;

      this.$emit("showModalValue", false); // Fecha o modal
      this.$emit("refreshData"); // Atualiza os dados na página principal
    },
    savePatient() {
      this.originalPatient = JSON.parse(JSON.stringify(this.patient)); // Atualiza o original
      this.showConfirmDialog = false;

      this.$emit("savePatient", this.patient); // Emite paciente atualizado para o componente pai
      this.$emit("showModalValue", false); // Fecha o modal após salvar
    },

    onTryClose() {
      if (this.hasChanges) {
        this.showConfirmDialog = true; // Mostra o diálogo de confirmação se houver mudanças
      } else {
        this.$emit("showModalValue", false); // Fecha o modal se não houver mudanças
      }
    },

    async autoFillAddress() {
      const cep = this.patient.cep.replace(/\D/g, "");
      if (cep.length !== 8) return;

      const url = `https://viacep.com.br/ws/${cep}/json/`;
      try {
        const response = await fetch(url);
        const data = await response.json();

        if (!data.erro) {
          this.patient.logradouro = data.logradouro;
          this.patient.bairro = data.bairro;
          this.patient.cidade = data.localidade;
          this.patient.uf = data.uf;
        }
      } catch (error) {
        console.error("Erro ao buscar o endereço:", error);
      }
    },

    deletePatient() {
      console.log("Paciente deletado");
    },
    calcularIdade() {
      if (this.patient.dataNascimento) {
        const hoje = new Date();
        const nascimento = new Date(this.patient.dataNascimento);

        if (!isNaN(nascimento.getTime())) {
          const anos = differenceInYears(hoje, nascimento);
          const meses = differenceInMonths(hoje, nascimento) % 12;
          const dias = differenceInDays(
            hoje,
            new Date(
              hoje.getFullYear(),
              hoje.getMonth() - (meses ? 1 : 0),
              nascimento.getDate()
            )
          );

          this.idade = `${anos} anos, ${meses} meses e ${dias} dias`;
        } else {
          this.idade = "Data de nascimento inválida";
        }
      }
    },
  },
};
</script>
