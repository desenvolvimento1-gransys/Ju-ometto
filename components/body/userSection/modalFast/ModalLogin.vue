<template>
  <v-dialog v-model="showLogin" max-width="360" @click:outside="closeLoginModal()">
    <v-card class="rounded-md overflow-hidden" :style="layout.modals.modaLogin.fontFamily">
      <!-- HEADER -->
      <div
        class="d-flex flex-column align-center justify-center"
        :style="layout.modals.modaLogin.dialogHeader"
      >
        
          <v-img width="68" :src="logoSrc" contain />
        
      </div>

      <!-- BODY -->
      <div class="px-5 pb-5 pt-6">
        <h2 class="text-center title" :style="layout.modals.modaLogin.title">
          Iniciar Sessão
        </h2>

        <!-- EMAIL -->
        <label
          class=" mt-4"
          aria-label="E-mail"
          :style="layout.modals.modaLogin.field"
        >
          <span :style="layout.modals.modaLogin.fieldIcon">
            <v-icon size="22">mdi-email-outline</v-icon>
          </span>
          <input
            v-model.trim="form.email"
            type="email"
            inputmode="email"
            autocomplete="email"
            placeholder="E-mail"
            class=""
            :style="layout.modals.modaLogin.fieldInput"
            @keyup="forceLowerMail(form.email)"
          />
        </label>

        <!-- SENHA -->
        <label
          class="field mt-3"
          aria-label="Senha"
          :style="layout.modals.modaLogin.field"
        >
          <span :style="layout.modals.modaLogin.fieldIcon">
            <v-icon size="22">mdi-lock-outline</v-icon>
          </span>
          <input
            :type="showPassword ? 'text' : 'password'"
            v-model="form.password"
            autocomplete="current-password"
            placeholder="Senha"
            :style="layout.modals.modaLogin.fieldInput"
            @keydown.enter="login(form)"
          />
          <button
            type="button"
            class="field__append"
            :style="layout.modals.modaLogin.fieldAppend"
            @click="showPassword = !showPassword"
            :aria-label="showPassword ? 'Ocultar senha' : 'Mostrar senha'"
          >
            <v-icon size="22">{{ showPassword ? 'mdi-eye-off-outline' : 'mdi-eye-outline' }}</v-icon>
          </button>
        </label>

        <!-- ENTRAR -->
        <button
          class="mt-5 lexend-btn"
          :disabled="loading"
          @click="login(form)"
          :style="[layout.modals.modaLogin.btnBase, layout.modals.modaLogin.btnPrimary]"
        >
          Entrar
        </button>

        <!-- CRIAR CONTA -->
        <button
          class="mt-3 lexend-btn"
          @click="openRegister()"
          :style="[layout.modals.modaLogin.btnBase, layout.modals.modaLogin.btnSecondary]"
        >
          Criar conta
        </button>

        <!-- ESQUECI MINHA SENHA -->
        <div class="text-center mt-3">
          <a
            href="#"
            class="lexend-btn"
            :style="layout.modals.modaLogin.forgot"
            @click.prevent="accountLost(form.email)"
          >
            Esqueci minha senha
          </a>
        </div>
      </div>
    </v-card>
  </v-dialog>
</template>

<script>
import { mapActions, mapState } from "vuex";

export default {
  name: "LoginDialog",
  props: {
    logoSrc: {
      type: String,
      default:
        "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'><circle cx='60' cy='60' r='56' fill='%23ffffff'/><text x='50%' y='55%' dominant-baseline='middle' text-anchor='middle' font-size='42' font-family='Arial' fill='%23b71c1c'>🐴</text></svg>"
    }
  },
  data() {
    return {
      showPassword: false,
      loading: false,
      form: { email: "", password: "" },
      rules: {
        required: v => !!v && String(v).trim().length > 0,
        email: v => /.+@.+\..+/.test(v || ""),
        min6: v => (v || "").length >= 6
      }
    };
  },
  computed: {
    ...mapState("User", ["showLogin", "showRegister", "showForget", "loginErrors", "errorsAccountLost"]),
    ...mapState("Layouts", ["layout"]),

    fieldRootStyle() {
      const base = this.layout.modals.modaLogin.field || {};
      const focused = this.layout.modals.modaLogin.fieldFocused || {};
      const placeholder = this.layout.modals.modaLogin.fieldInputPlaceholder || {};
      return {
        ...base,
        "--field-focused-border-color": focused.borderColor || "#7E100B",
        "--field-focused-shadow": focused.boxShadow || "0 0 0 2px rgba(126,16,11,0.12)",
        "--placeholder-color": placeholder.color || "#7b8794"
      };
    }
  },
  methods: {
    ...mapActions("User", [
      "openLoginModal",
      "openRegisterModal",
      "openForgetModal",
      "closeLoginModal",
      "closeRegisterModal",
      "closeForgetModal",
      "login",
      "accountLost",
      "cleanAccountLostErrors"
    ]),

    forceLowerMail(value) {
      this.form.email = (value || "").toLowerCase();
    },

    accountLost(){
      this.openForgetModal();
            this.closeLoginModal();

    },
    openRegister() {
      this.openRegisterModal();
      this.closeLoginModal();
    },

    openForget() {
      this.openForgetModal();
      this.closeLoginModal();
    }
  },
  beforeDestroy() {
    this.cleanAccountLostErrors();
  }
};
</script>

<style scoped>
/* Pseudo-selectors guiados por variáveis vindas do layout */
.field:focus-within {
  border-color: var(--field-focused-border-color);
  box-shadow: var(--field-focused-shadow);
}
.field__input::placeholder {
  color: var(--placeholder-color);
}

/* Estrutura mínima para não brigar com o layout */
.field {
  display: flex;
  align-items: center;
}
.field__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.field__input {
  width: 100%;
  border: 0;
  outline: none;
  background: transparent;
}
</style>
