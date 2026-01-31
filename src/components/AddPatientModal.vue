<template>
  <q-dialog :model-value="show" @update:model-value="updateShow" persistent>
    <q-card class="q-pa-md" style="width: 40vw; height: 80vh; max-width: 100%">
      <!-- Botão de Fechar no canto superior direito -->
      <q-btn
        icon="close"
        flat
        dense
        style="top: 0; right: 0; position: absolute; z-index: 1"
        @click="closeDialog"
      />

      <q-breadcrumbs separator="/" class="q-mb-md">
        <q-breadcrumbs-el />
      </q-breadcrumbs>

      <!-- Conteúdo do Step -->
      <div class="q-gutter-md">
        <q-card-section v-if="currentStep === 1">
          <div class="text-h6 q-mb-md">Dados Pessoais</div>
          <q-form @submit="nextStep">
            <q-input
              v-model="newPatient.nome"
              label="Nome"
              dense
              filled
              class="q-mb-md"
            />
            <q-input
              v-model="newPatient.cartaoSUS"
              label="Cartão SUS"
              dense
              filled
              class="q-mb-md"
            />
            <q-input
              v-model="newPatient.dataNascimento"
              label="Data de Nascimento"
              type="date"
              dense
              filled
              class="q-mb-md"
            />
            <q-select
              v-model="newPatient.sexo"
              :options="['Masculino', 'Feminino']"
              label="Sexo"
              dense
              filled
              class="q-mb-md"
            />
            <q-input
              v-model="newPatient.celular"
              label="Celular"
              mask="(##) #####-####"
              dense
              filled
              class="q-mb-md"
            />
            <q-input
              v-model="newPatient.celularRecados"
              label="Celular para Recados"
              mask="(##) #####-####"
              dense
              filled
              class="q-mb-md"
            />
            <q-input
              v-model="newPatient.telefone"
              label="Telefone"
              mask="(##) ####-####"
              dense
              filled
              class="q-mb-md"
            />
            <q-input
              v-model="newPatient.dataCadastro"
              label="Data do Cadastro"
              type="date"
              dense
              filled
              class="q-mb-md"
            />
          </q-form>
        </q-card-section>

        <q-card-section v-if="currentStep === 2">
          <div class="text-h6 q-mb-md">Endereço</div>
          <q-form @submit="nextStep">
            <q-input
              v-model="newPatient.cep"
              label="CEP"
              mask="##.###-###"
              dense
              filled
              class="q-mb-md"
              @change="autoFillAddress"
            />
            <q-input
              v-model="newPatient.logradouro"
              label="Logradouro"
              dense
              filled
              class="q-mb-md"
              maxlength="100"
            />
            <q-input
              v-model="newPatient.numero"
              label="Número"
              dense
              filled
              class="q-mb-md"
              maxlength="50"
            />
            <q-input
              v-model="newPatient.bairro"
              label="Bairro"
              dense
              filled
              class="q-mb-md"
              maxlength="100"
            />
            <q-input
              v-model="newPatient.cidade"
              label="Cidade"
              dense
              filled
              class="q-mb-md"
            />
            <q-input
              v-model="newPatient.uf"
              label="Estado"
              dense
              filled
              class="q-mb-md"
              maxlength="50"
            />
            <q-input
              v-model="newPatient.complemento"
              label="Complemento"
              dense
              filled
              class="q-mb-md"
              maxlength="100"
            />
          </q-form>
        </q-card-section>

        <q-card-section v-if="currentStep === 3">
          <div class="text-h6 q-mb-md">Unidade Básica de Saúde</div>
          <q-form @submit="nextStep">
            <q-input
              v-model="newPatient.nomeUBS"
              label="Nome da UBS"
              dense
              filled
              class="q-mb-md"
              maxlength="100"
            />
            <q-input
              v-model="newPatient.acsResponsavel"
              label="ACS Responsável"
              dense
              filled
              class="q-mb-md"
              maxlength="100"
            />
          </q-form>
        </q-card-section>

        <q-card-section v-if="currentStep === 4">
          <div class="text-h6 q-mb-md">Condições de Saúde</div>
          <q-form @submit="nextStep">
            <q-input
              v-model="newPatient.diagnosticoClinico"
              label="Diagnóstico Clínico"
              dense
              filled
              type="textarea"
              maxlength="1000"
              autogrow
              class="q-mb-md"
            />
            <q-input
              v-model="newPatient.comorbidadesAssociadas"
              label="Comorbidades Associadas"
              type="textarea"
              maxlength="1000"
              autogrow
              dense
              filled
              class="q-mb-md"
            />
            <q-input
              v-model="newPatient.ultimaInternacao"
              label="Última Internação"
              type="date"
              dense
              filled
              class="q-mb-md"
            />
            <q-input
              v-model="newPatient.medicoResponsavel"
              label="Médico Responsável"
              dense
              filled
              class="q-mb-md"
            />
            <q-select
              v-model="newPatient.nivelPrioridade"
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
          </q-form>
        </q-card-section>

        <q-card-section v-if="currentStep === 5">
          <div class="text-h6 q-mb-md">
            Sessão Exclusiva para Atenção Primária
          </div>
          <q-form @submit="savePatient">
            <q-select
              v-model="newPatient.motivosProcura"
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
              filled
              multiple
              class="q-mb-md"
            />
            <q-input
              v-model="newPatient.queixaPaciente"
              label="Queixa do Paciente"
              type="textarea"
              dense
              filled
              class="q-mb-md"
              maxlength="1000"
              autogrow
            />
            <q-input
              v-model="newPatient.principaisAchados"
              label="Principais Achados do Exame Físico"
              dense
              filled
              class="q-mb-md"
              type="textarea"
              maxlength="1000"
              autogrow
            />
            <q-input
              v-model="newPatient.testesRealizados"
              label="Testes Padronizados Realizados"
              type="textarea"
              dense
              filled
              class="q-mb-md"
              maxlength="1000"
              autogrow
            />
            <q-input
              v-model="newPatient.condicaoFuncional"
              label="Condição Funcional do Paciente"
              type="textarea"
              dense
              filled
              class="q-mb-md"
              maxlength="1000"
              autogrow
            />
            <q-input
              v-model="newPatient.fatoresAmbientais"
              label="Fatores Ambientais e Pessoais"
              type="textarea"
              dense
              filled
              class="q-mb-md"
              maxlength="1000"
              autogrow
            />
            <q-input
              v-model="newPatient.diagnosticoFisioterapeutico"
              label="Diagnóstico Fisioterapêutico"
              type="textarea"
              dense
              filled
              class="q-mb-md"
              maxlength="1000"
              autogrow
            />
            <q-select
              v-model="newPatient.atividadesParticipa"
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
            <q-input
              v-model="newPatient.condutaAdotada"
              label="Conduta Adotada"
              type="textarea"
              dense
              filled
              class="q-mb-md"
              maxlength="1000"
              autogrow
            />
          </q-form>
        </q-card-section>
      </div>

      <!-- Botões de navegação -->
      <q-card-actions align="right">
        <q-btn
          v-if="currentStep > 1"
          flat
          label="Voltar"
          color="secondary"
          @click="prevStep"
        />
        <q-btn
          v-if="currentStep < breadcrumbs.length"
          flat
          label="Próximo"
          color="primary"
          type="submit"
          @click="nextStep"
        />
        <q-btn
          v-if="currentStep === breadcrumbs.length"
          flat
          label="Salvar"
          :loading="loading"
          :disable="loading"
          color="primary"
          @click="savePatient"
        />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<script>
import { createPatient } from "src/services/pacient";
import { LocalStorage } from "quasar";
import { searchCepInfo } from "src/services/viaCep";

console.log();

export default {
  props: {
    show: Boolean,
  },
  data() {
    return {
      loading: false,
      currentStep: 1,
      breadcrumbs: [
        "Dados Pessoais",
        "Endereço",
        "UBS",
        "Condições de Saúde",
        "Sessão Exclusiva para Atenção Primária",
      ],
      newPatient: {
        nome: "",
        estado: "",
        sexo: "",
        celular: "",
        celularRecados: "",
        telefone: "",
        dataNascimento: "",
        cartaoSUS: "",
        dataCadastro: "",
        cep: "",
        logradouro: "",
        numero: "",
        bairro: "",
        cidade: "",
        uf: "",
        complemento: "",
        nomeUBS: "",
        acsResponsavel: "",
        diagnosticoClinico: "",
        comorbidadesAssociadas: "",
        ultimaInternacao: "",
        medicoResponsavel: "",
        nivelPrioridade: "",
        motivosProcura: [],
        queixaPaciente: "",
        principaisAchados: "",
        testesRealizados: "",
        condicaoFuncional: "",
        fatoresAmbientais: "",
        diagnosticoFisioterapeutico: "",
        atividadesParticipa: [],
        condutaAdotada: "",
      },
    };
  },
  methods: {
    updateShow(value) {
      this.$emit("update:show", value);
    },
    closeDialog() {
      this.currentStep = 1;
      this.updateShow(false);
    },
    nextStep() {
      if (this.currentStep < this.breadcrumbs.length) {
        this.currentStep++;
      }
    },
    prevStep() {
      if (this.currentStep > 1) {
        this.currentStep--;
      }
    },
    async autoFillAddress() {
      const cepFormated = this.newPatient.cep.replace(/\D/g, "");
      if (cepFormated.length !== 8) return;

      const data = await searchCepInfo(cepFormated);

      if (!data.erro) {
        this.newPatient.logradouro = data.logradouro;
        this.newPatient.bairro = data.bairro;
        this.newPatient.cidade = data.localidade;
        this.newPatient.uf = data.uf;
      }
    },

    async savePatient() {
      this.loading = true;

      let user = LocalStorage.getItem("@SRF/USER");
      let clinicas = [];

      clinicas.push(user?.ClinicaId || null);

      let responsavelId = user?.id || null;

      try {
        const bodyRequest = {
          estado: this.newPatient.estado,
          nome: this.newPatient.nome,
          sus: this.newPatient.cartaoSUS,
          data: new Date().toISOString().split("T")[0],
          dataNascimento: this.newPatient.dataNascimento,
          sexo: this.newPatient.sexo,
          celular: this.newPatient.celular,
          celularRecados: this.newPatient.celularRecados,
          telefone: this.newPatient.telefone,
          dataCadastro:
            this.newPatient.dataCadastro ||
            new Date().toISOString().split("T")[0],
          cep: this.newPatient.cep,
          logradouro: this.newPatient.logradouro,
          numero: this.newPatient.numero,
          bairro: this.newPatient.bairro,
          cidade: this.newPatient.cidade,
          uf: this.newPatient.uf,
          complemento: this.newPatient.complemento,
          nomeUBS: this.newPatient.nomeUBS,
          acsResponsavel: this.newPatient.acsResponsavel,
          diagnosticoClinico: this.newPatient.diagnosticoClinico,
          comorbidadesAssociadas: this.newPatient.comorbidadesAssociadas,
          ultimaInternacao: this.newPatient.ultimaInternacao,
          medicoResponsavel: this.newPatient.medicoResponsavel,
          nivelPrioridade: this.newPatient.nivelPrioridade,
          motivosProcura: this.newPatient.motivosProcura,
          queixaPaciente: this.newPatient.queixaPaciente,
          principaisAchados: this.newPatient.principaisAchados,
          testesRealizados: this.newPatient.testesRealizados,
          condicaoFuncional: this.newPatient.condicaoFuncional,
          fatoresAmbientais: this.newPatient.fatoresAmbientais,
          diagnosticoFisioterapeutico:
            this.newPatient.diagnosticoFisioterapeutico,
          atividadesParticipa: this.newPatient.atividadesParticipa,
          condutaAdotada: this.newPatient.condutaAdotada,
          ResponsavelId: responsavelId,
          clinicaIds: clinicas,
        };

        const response = await createPatient(bodyRequest);
        console.log("Paciente salvo com sucesso:", response);
        this.closeDialog();
      } catch (error) {
        console.log("Erro ao salvar paciente:", error);
      } finally {
        this.loading = false; // Finaliza o loading
      }
    },
  },
};
</script>

























