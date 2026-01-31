<template>
  <q-page style="min-height: 300px">
    <h5 class="text-secondary text-bold q-mb-lg">Bem vindo(a)</h5>

    <q-form @submit="login">
      <q-input
        class="q-mb-md bg-grey-4 rounded-borders"
        color="primary"
        dense
        outlined
        label="Usuário"
        v-model="state.user.username"
        type="text"
        autofocus
      >
        <template
          v-slot:append
          v-if="state.user.username !== '' || state.user.password !== ''"
        >
          <q-icon class="cursor-pointer" name="close" @click="resetLoginForm" />
        </template>
      </q-input>

      <q-input
        class="q-mb-md bg-grey-4 rounded-borders"
        color="primary"
        dense
        outlined
        label="Senha"
        v-model="state.user.password"
        :type="!state.isVisiblePassword ? 'password' : 'text'"
      >
        <template v-slot:append v-if="state.user.password !== ''">
          <q-icon
            class="cursor-pointer"
            :name="state.isVisiblePassword ? 'visibility' : 'visibility_off'"
            @click="toggleVisibility"
          />
        </template>
      </q-input>

      <div class="q-mt-md">
        <q-btn
          class="fit"
          color="secondary"
          label="Entrar"
          type="submit"
          :loading="state.isLoading"
        />
      </div>

      <!-- Link "Esqueci minha senha" -->
      <div class="q-mt-md text-center">
        <span
          style="text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.5)"
          class="link"
          @click="showForgotPasswordModal"
          >Esqueci minha senha</span
        >
      </div>
    </q-form>

    <!-- Modal para recuperação de senha -->
    <q-dialog v-model="state.showForgotPasswordModal">
      <q-card>
        <q-card-section>
          <div class="text-h6">Recuperação de Senha</div>
        </q-card-section>

        <q-card-section>
          <q-input
            v-model="state.forgotPasswordEmail"
            type="email"
            label="Digite seu email"
            outlined
            dense
          />
        </q-card-section>

        <q-card-actions align="right">
          <q-btn
            v-show="!state.isLoadingEmail"
            flat
            label="Cancelar"
            color="primary"
            @click="closeForgotPasswordModal"
          />
          <q-btn
            flat
            label="Enviar"
            color="secondary"
            @click="submitForgotPassword"
            :loading="state.isLoadingEmail"
          />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script>
import { reactive } from "@vue/reactivity";
import { useRouter } from "vue-router";
import { onBeforeMount } from "@vue/runtime-core";

import { LocalStorage } from "quasar";
import { TOKEN_STORAGE, USER_STORAGE } from "../variables/LocalStorage";

import { isEmail, isEmpty, isLength } from "../util/validator";
import { isValidToken, loginService } from "../services/auth";
import { forgotPassword } from "src/services/responsavel";
import {
  showNegativeNotify,
  showWarningNotify,
  showPositiveNotify,
} from "../util/plugins";

const HOME_PAGE = "/home";

export default {
  setup() {
    const state = reactive({
      isLoading: false,
      isLoadingEmail: false,
      errorsState: {},
      isVisiblePassword: false,
      currentScreen: "login",
      user: {
        username: "",
        password: "",
      },
      showForgotPasswordModal: false,
      forgotPasswordEmail: "",
    });

    const router = useRouter();

    onBeforeMount(() => {
      if (isValidToken()) {
        return router.push(HOME_PAGE);
      }
    });

    function resetLoginForm() {
      state.user.username = "";
      state.user.password = "";
    }

    function toggleVisibility() {
      state.isVisiblePassword = !state.isVisiblePassword;
    }

    function login() {
      if (validateLoginForm()) {
        state.isLoading = true;
        handleLogin();
      }
    }

    function validateLoginForm() {
      if (isEmpty(state.user.username)) {
        showWarningNotify("Usuário não preenchido.");
        return false;
      }

      if (isEmpty(state.user.password)) {
        showWarningNotify("Senha não preenchida");
        return false;
      } else if (
        !isLength(state.user.password, { gte: 4, lte: 255, trim: true })
      ) {
        showWarningNotify("Senha inválida.");
        return false;
      }

      return true;
    }

    async function handleLogin() {
      let username = state.user.username;
      let password = state.user.password;

      const response = await loginService(username, password);

      if (!response) {
        state.isLoading = false;
        showNegativeNotify("Ocorreu um erro ao fazer o login.");
        return;
      }

      if (response.status == 200) {
        state.isLoading = false;

        if (!response.error) {
          let data = response.data;
          LocalStorage.set(USER_STORAGE, data.user);
          LocalStorage.set(TOKEN_STORAGE, data.token);

          return router.push(HOME_PAGE);
        } else {
          state.isLoading = false;
          showNegativeNotify("Usuário ou senha inválidos.");
        }
      }

      if (response.status == 401) {
        state.isLoading = false;
        showNegativeNotify("Usuário ou senha inválidos.");
      }

      if (response.status == 404) {
        state.isLoading = false;
        showNegativeNotify("Usuário não encontrado.");
      }

      if (response.status == 500) {
        state.isLoading = false;
        showWarningNotify("O servidor está temporariamente indisponível");
      }
    }

    function showForgotPasswordModal() {
      state.showForgotPasswordModal = true;
    }

    function closeForgotPasswordModal() {
      state.showForgotPasswordModal = false;
      state.forgotPasswordEmail = "";
    }

    async function submitForgotPassword() {
      if (isEmpty(state.forgotPasswordEmail)) {
        showWarningNotify("Por favor, preencha o email.");
        return;
      }

      if (!isEmail(state.forgotPasswordEmail)) {
        showWarningNotify("Por favor, preencha um email válido.");
        return;
      }

      state.isLoadingEmail = true;

      try {
        const response = await forgotPassword(state.forgotPasswordEmail);

        state.isLoadingEmail = false;

        if (response.status === 200) {
          showPositiveNotify(response.data.message);
          closeForgotPasswordModal();
        } else if (response.status === 404) {
          showNegativeNotify(response.data.error);
        } else {
          showNegativeNotify("Houve um erro, tente novamente mais tarde.");
        }
      } catch (error) {
        state.isLoadingEmail = false;
        showNegativeNotify("Houve um erro, tente novamente mais tarde.");
      }
    }

    return {
      state,
      resetLoginForm,
      toggleVisibility,
      login,
      showForgotPasswordModal,
      closeForgotPasswordModal,
      submitForgotPassword,
    };
  },
};
</script>

<style scoped>
.link {
  color: #fff;
  font-weight: bold;
  text-decoration: none;
  transition: 0.2s;
  cursor: pointer;
}

.link:hover {
  color: #00a99d;
}
</style>
