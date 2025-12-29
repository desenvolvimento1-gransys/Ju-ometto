<template>
  <v-dialog v-model="showForget" max-width="360" persistent>
    <v-card class="rounded-md overflow-hidden">
      <!-- HEADER -->
      <div  :style="layout.modals.modaLogin.dialogHeader" class=" d-flex flex-column align-center justify-center">
        <v-img width="68" :src="logoSrc" contain />
      </div>

      <!-- BODY -->
      <div class="px-5 pb-5 pt-6">
        <h2 class="text-center title">Esqueceu sua senha?</h2>

        <!-- EMAIL -->
        <label class="field mt-4" aria-label="E-mail">
          <span class="field__icon">
            <v-icon size="22">mdi-email-outline</v-icon>
          </span>
          <input
            v-model.trim="email"
            type="email"
            inputmode="email"
            autocomplete="email"
            placeholder="E-mail"
            class="field__input"
          />
        </label>

        <!-- FEEDBACK DA STORE -->
        <p v-if="feedbackText" :class="['mt-3', feedbackClass]" style="font-size:13px;">
          {{ feedbackText }}
        </p>

        <!-- CTA -->
        <button
          class="mt-4 btn-primary lexend-btn"
          :disabled="loading || !isValidEmail"
          @click="onRecover"
        >
          Recuperar conta
        </button>

        <button class="mt-3 btn-secondary lexend-btn" @click="onBack()">
          Voltar
        </button>
      </div>
    </v-card>
  </v-dialog>
</template>

<script>
import { mapActions, mapState } from "vuex";

export default {
  name: "ForgotPasswordDialog",
  props: {
    value: { type: Boolean, default: false },
    logoSrc: {
      type: String,
      default:
        "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'><circle cx='60' cy='60' r='56' fill='%23ffffff'/><text x='50%' y='55%' dominant-baseline='middle' text-anchor='middle' font-size='42' font-family='Arial' fill='%23b71c1c'>🐴</text></svg>"
    }
  },
  data() {
    return {
      isOpen: this.value,
      loading: false,
      email: ""
    };
  },
  computed: {
    ...mapState("User", ["errorsAccountLost","showForget"]), // SET_ACCOUNTLOSTERRORS escreve aqui
 ...mapState("Layouts", ["layout", "config"]),
    isValidEmail() {
      return /.+@.+\..+/.test(this.email || "");
    },

    // Deriva uma string de feedback da store (pode ser erro ou sucesso, tua API manda mensagem nos dois)
    feedbackText() {
      return typeof this.errorsAccountLost === "string" ? this.errorsAccountLost : null;
    },
    // Heurística besta pra cor do feedback
    feedbackClass() {
      if (!this.feedbackText) return "";
      const ok = /(enviado|verifique|enviamos|sucesso|recupera)/i.test(this.feedbackText);
      return ok ? "text-success" : "text-error";
    }
  },
  watch: {
    value(v) { this.isOpen = v; },
    isOpen(v) {
      this.$emit("input", v);
      this.$emit("update:value", v);
    }
  },
  methods: {
    ...mapActions("User", [
     "openLoginModal",
      "openRegisterModal",
      "openForgetModal",
          "closeLoginModal",
    "closeRegisterModal",
    "closeForgetModal",      // abre modal de login
    ]),

    async onRecover() {
      if (!this.isValidEmail || this.loading) return;
      this.loading = true;
      try {
        await this.cleanAccountLostErrors();
        await this.accountLost(this.email);

        // Se a mensagem parecer sucesso, volta pro login depois de um respiro
        if (this.feedbackText && /(enviado|verifique|enviamos|sucesso)/i.test(this.feedbackText)) {
          setTimeout(() => {
            this.openLoginModal();
            this.isOpen = false; // sincroniza v-model imediatamente
          }, 600);
        }
      } finally {
        this.loading = false;
      }
    },

    onBack() {
      // volta pro login sem teatro
      this.openLoginModal();
      this.closeForgetModal();
    }
  }
};
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Lexend:wght@300;400;500;600;700&display=swap');

/* Fonte global */
*,
.title,
.lexend-btn,
.field__input { font-family: 'Lexend', sans-serif !important; }

/* Header */
.dialog-header { background: #7E100B; height: 92px; position: relative; }
.elevate-logo { border: 4px solid #ffffff; background: #ffffff; margin-top: 46px; }

/* Título */
.title { margin: 0; font-weight: 800; font-size: 18px; color: #7E100B; }

/* Campo */
.field {
  display: flex; align-items: center;
  border: 1px solid #cfd6e4; border-radius: 10px;
  min-height: 50px; padding: 0 12px; background: #fff;
}
.field:focus-within { border-color: #7E100B; box-shadow: 0 0 0 2px rgba(126,16,11,0.12); }
.field__icon { display: inline-flex; align-items: center; justify-content: center; width: 28px; margin-right: 8px; color: #5f6b7a; }
.field__input { flex: 1; border: 0; outline: none; background: transparent; font-size: 14px; line-height: 1.4; height: 48px; }
.field__input::placeholder { color: #7b8794; }

/* Botões */
.btn-primary, .btn-secondary {
  width: 100%; height: 50px; border-radius: 8px;
  font-weight: 700; border: 0; cursor: pointer;
}
.btn-primary { background: #1abc64; color: #fff; }
.btn-secondary { background: #CFD8DC; color: #263238; }

/* Feedback */
.text-success { color: #1b8f4d; }
.text-error { color: #b13030; }

/* Spacers */
.mt-3 { margin-top: 12px; }
.mt-4 { margin-top: 16px; }
</style>
