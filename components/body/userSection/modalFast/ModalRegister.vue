<template>
  <v-dialog v-model="showRegisterModel" max-width="360">
    <v-card class="rounded-md overflow-hidden" :style="layout.modals.modaLogin.fontFamily">
      <!-- HEADER -->
      <div class="d-flex flex-column align-center justify-center" :style="layout.modals.modaLogin.dialogHeader">
        <v-img width="68" :src="logoSrc" contain />
      </div>

      <!-- BODY -->
      <div class="px-5 pb-5 pt-6">
        <h2 class="text-center" :style="layout.modals.modaLogin.title">Criar conta</h2>

        <!-- EMPRESA (SWITCH) -->
        <div v-if="layout.register.company.show" class="mt-2">
          <v-switch
            v-model="formData.company"
            :color="layout.register.company.color"
            :label="layout.register.company.label"
            density="compact"
            hide-details
          />
        </div>

        <!-- NOME / FANTASIA -->
        <label
          v-if="!formData.company && layout.register.name.show"
          class="mt-3"
          aria-label="Nome"
          :style="fieldRootStyle"
        >
          <span :style="layout.modals.modaLogin.fieldIcon">
            <v-icon size="22">mdi-account-outline</v-icon>
          </span>
          <input
            v-model.trim="formData.fantasy_name"
            type="text"
            autocomplete="name"
            :placeholder="layout.register.name.label"
            :style="layout.modals.modaLogin.fieldInput"
          />
        </label>

        <label
          v-if="formData.company && layout.register.fantasyName.show"
          class="mt-3"
          aria-label="Nome fantasia"
          :style="fieldRootStyle"
        >
          <span :style="layout.modals.modaLogin.fieldIcon">
            <v-icon size="22">mdi-storefront-outline</v-icon>
          </span>
          <input
            v-model.trim="formData.fantasy_name"
            type="text"
            autocomplete="organization"
            :placeholder="layout.register.fantasyName.label"
            :style="layout.modals.modaLogin.fieldInput"
          />
        </label>
        <p v-if="formErrors.fantasy_name" class="error-text">{{ formErrors.fantasy_name }}</p>

        <!-- RAZÃO SOCIAL -->
        <label
          v-if="formData.company && layout.register.companyName.show"
          class="mt-3"
          aria-label="Razão social"
          :style="fieldRootStyle"
        >
          <span :style="layout.modals.modaLogin.fieldIcon">
            <v-icon size="22">mdi-domain</v-icon>
          </span>
          <input
            v-model.trim="formData.social_name"
            type="text"
            autocomplete="organization"
            :placeholder="layout.register.companyName.label"
            :style="layout.modals.modaLogin.fieldInput"
          />
        </label>
        <p v-if="formErrors.social_name && formData.company" class="error-text">{{ formErrors.social_name }}</p>

        <!-- TELEFONE -->
        <label
          v-if="layout.register.phone.show"
          class="mt-3"
          aria-label="Telefone"
          :style="fieldRootStyle"
        >
          <span :style="layout.modals.modaLogin.fieldIcon">
            <v-icon size="22">mdi-phone</v-icon>
          </span>
          <input
            v-model="formData.phone_number"
            type="tel"
            :placeholder="layout.register.phone.label"
            :style="layout.modals.modaLogin.fieldInput"
            autocomplete="tel"
            @input="formatPhone"
          />
        </label>
        <p v-if="formErrors.phone_number" class="error-text">{{ formErrors.phone_number }}</p>

        <!-- CPF -->
        <label
          v-if="!formData.company && layout.register.cpf.show"
          class="mt-3"
          aria-label="CPF"
          :style="fieldRootStyle"
        >
          <span :style="layout.modals.modaLogin.fieldIcon">
            <v-icon size="22">mdi-card-account-details-outline</v-icon>
          </span>
          <input
            v-model="formData.cpf_cnpj"
            type="text"
            :placeholder="layout.register.cpf.label"
            :style="layout.modals.modaLogin.fieldInput"
            inputmode="numeric"
            @input="formatCPF"
            maxlength="14"
          />
        </label>

        <!-- CNPJ -->
        <label
          v-if="formData.company && layout.register.cnpj.show"
          class="mt-3"
          aria-label="CNPJ"
          :style="fieldRootStyle"
        >
          <span :style="layout.modals.modaLogin.fieldIcon">
            <v-icon size="22">mdi-card-account-details-outline</v-icon>
          </span>
          <input
            v-model="formData.cpf_cnpj"
            type="text"
            :placeholder="layout.register.cnpj.label"
            :style="layout.modals.modaLogin.fieldInput"
            inputmode="numeric"
            @input="formatCNPJ"
            maxlength="18"
          />
        </label>
        <p v-if="formErrors.cpf_cnpj" class="error-text">{{ formErrors.cpf_cnpj }}</p>

        <!-- ANIVERSÁRIO / GÊNERO -->
        <label
          v-if="layout.register.birthday.show"
          class="mt-3"
          aria-label="Data de nascimento"
          :style="fieldRootStyle"
        >
          <span :style="layout.modals.modaLogin.fieldIcon">
            <v-icon size="22">mdi-calendar</v-icon>
          </span>
          <input
            v-model="formData.birthday"
            type="date"
            :placeholder="layout.register.birthday.label"
            :style="layout.modals.modaLogin.fieldInput"
          />
        </label>
        <p v-if="formErrors.birthday" class="error-text">{{ formErrors.birthday }}</p>

        <label
          v-if="!formData.company && layout.register.gender.show"
          class="mt-3"
          aria-label="Gênero"
          :style="fieldRootStyle"
        >
          <span :style="layout.modals.modaLogin.fieldIcon">
            <v-icon size="22">mdi-gender-male-female</v-icon>
          </span>
          <select
            v-model="formData.gender"
            :style="layout.modals.modaLogin.fieldInput"
          >
            <option value="" disabled hidden>{{ layout.register.gender.label }}</option>
            <option v-for="g in config.genderList" :key="g.value" :value="g.value">
              {{ g.name }}
            </option>
          </select>
        </label>
        <p v-if="formErrors.gender" class="error-text">{{ formErrors.gender }}</p>

        <!-- EMAIL -->
        <label
          v-if="layout.register.email.show"
          class="mt-3"
          aria-label="Email"
          :style="fieldRootStyle"
        >
          <span :style="layout.modals.modaLogin.fieldIcon">
            <v-icon size="22">mdi-email-outline</v-icon>
          </span>
          <input
            v-model.trim="formData.email"
            type="email"
            inputmode="email"
            autocomplete="email"
            :placeholder="layout.register.email.label"
            :style="layout.modals.modaLogin.fieldInput"
            @keyup="forceLowerMail"
          />
        </label>
        <p v-if="formErrors.email" class="error-text">{{ formErrors.email }}</p>

        <!-- SENHA / CONFIRMAR -->
        <label
          v-if="layout.register.password.show"
          class="mt-3"
          aria-label="Senha"
          :style="fieldRootStyle"
        >
          <span :style="layout.modals.modaLogin.fieldIcon">
            <v-icon size="22">mdi-lock-outline</v-icon>
          </span>
          <input
            :type="showPassword ? 'text' : 'password'"
            v-model="formData.password"
            autocomplete="new-password"
            :placeholder="layout.register.password.label"
            :style="layout.modals.modaLogin.fieldInput"
          />
          <button
            type="button"
            :style="layout.modals.modaLogin.fieldAppend"
            @click="showPassword = !showPassword"
            :aria-label="showPassword ? 'Ocultar senha' : 'Mostrar senha'"
          >
            <v-icon size="22">{{ showPassword ? 'mdi-eye-off-outline' : 'mdi-eye-outline' }}</v-icon>
          </button>
        </label>
        <p v-if="formErrors.password" class="error-text">{{ formErrors.password }}</p>

        <label
          v-if="layout.register.passwordConfirmation.show"
          class="mt-3"
          aria-label="Confirmar senha"
          :style="fieldRootStyle"
        >
          <span :style="layout.modals.modaLogin.fieldIcon">
            <v-icon size="22">mdi-lock-outline</v-icon>
          </span>
          <input
            :type="showConfirm ? 'text' : 'password'"
            v-model="formData.password_confirmation"
            autocomplete="new-password"
            :placeholder="layout.register.passwordConfirmation.label"
            :style="layout.modals.modaLogin.fieldInput"
          />
          <button
            type="button"
            :style="layout.modals.modaLogin.fieldAppend"
            @click="showConfirm = !showConfirm"
            :aria-label="showConfirm ? 'Ocultar senha' : 'Mostrar senha'"
          >
            <v-icon size="22">{{ showConfirm ? 'mdi-eye-off-outline' : 'mdi-eye-outline' }}</v-icon>
          </button>
        </label>
        <p v-if="formErrors.password_confirmation" class="error-text">{{ formErrors.password_confirmation }}</p>

        <!-- CTA -->
        <button
          class="mt-4 lexend-btn"
          :disabled="loading"
          @click="onSubmit"
          :style="[layout.modals.modaLogin.btnBase, layout.modals.modaLogin.btnPrimary]"
        >
          {{ layout.register.finishBtn?.text || 'Criar conta' }}
        </button>

        <!-- LINK: Eu tenho conta -->
        <div class="text-center mt-3">
          <a href="#" @click.prevent="goLogin()" :style="layout.modals.modaLogin.haveAccount">
            Eu tenho conta
          </a>
        </div>
      </div>
    </v-card>
  </v-dialog>
</template>

<script>
import { mapActions, mapState } from "vuex";

export default {
  name: "RegisterDialog",
  props: {
    logoSrc: {
      type: String,
      default:
        "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 120'><circle cx='60' cy='60' r='56' fill='%23ffffff'/><text x='50%' y='55%' dominant-baseline='middle' text-anchor='middle' font-size='42' font-family='Arial' fill='%23b71c1c'>🐴</text></svg>"
    }
  },
  data() {
    return {
      loading: false,
      showPassword: false,
      showConfirm: false,
      formData: {
        company: false,
        fantasy_name: "",
        social_name: "",
        phone_number: "",
        cpf_cnpj: "",
        birthday: "",
        gender: "",
        email: "",
        password: "",
        password_confirmation: ""
      }
    };
  },
  computed: {
    ...mapState("User", ["showRegister", "formErrors"]),
    ...mapState("Layouts", ["layout", "config"]),

    showRegisterModel: {
      get() {
        return this.showRegister;
      },
      set(v) {
        v ? this.openRegisterModal() : this.closeRegisterModal();
      }
    },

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
      "register",
      "openLoginModal",
      "openRegisterModal",
      "closeLoginModal",
      "closeRegisterModal"
    ]),

    onlyDigits(value) {
      return (value || "").replace(/\D/g, "");
    },

    formatPhone(event) {
      let value = event.target.value.replace(/\D/g, "");
      
      if (value.length > 11) {
        value = value.substring(0, 11);
      }
      
      if (value.length <= 10) {
        // Formato (99) 9999-9999
        value = value.replace(/^(\d{2})(\d{4})(\d{4})$/, "($1) $2-$3");
      } else if (value.length === 11) {
        // Formato (99) 99999-9999
        value = value.replace(/^(\d{2})(\d{5})(\d{4})$/, "($1) $2-$3");
      }
      
      this.formData.phone_number = value;
    },

    formatCPF(event) {
      let value = event.target.value.replace(/\D/g, "");
      
      if (value.length > 11) {
        value = value.substring(0, 11);
      }
      
      if (value.length <= 11) {
        value = value.replace(/^(\d{3})(\d{3})(\d{3})(\d{2})$/, "$1.$2.$3-$4");
      }
      
      this.formData.cpf_cnpj = value;
    },

    formatCNPJ(event) {
      let value = event.target.value.replace(/\D/g, "");
      
      if (value.length > 14) {
        value = value.substring(0, 14);
      }
      
      if (value.length <= 14) {
        value = value.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, "$1.$2.$3/$4-$5");
      }
      
      this.formData.cpf_cnpj = value;
    },

    buildPayload() {
      const isCompany = !!this.formData.company;

      const payload = {
        company: isCompany,
        fantasy_name: (this.formData.fantasy_name || "").trim(),
        phone_number: this.onlyDigits(this.formData.phone_number),
        cpf_cnpj: this.onlyDigits(this.formData.cpf_cnpj),
        birthday: this.formData.birthday || null,
        gender: this.formData.gender || null,
        email: (this.formData.email || "").trim().toLowerCase(),
        password: this.formData.password,
        password_confirmation: this.formData.password_confirmation
      };

      if (isCompany) {
        payload.social_name = (this.formData.social_name || "").trim();
        payload.company_id = this.config?.company_id || 38;
      }

      return payload;
    },

    async onSubmit() {
      if (this.loading) return;
      const ok = this.validate();
      if (!ok) return;
      this.loading = true;
      try {
        const payload = this.buildPayload();
        await this.register(payload);
        this.openLoginModal();
        this.closeRegisterModal();
      } finally {
        this.loading = false;
      }
    },

    goLogin() {
      this.openLoginModal();
      this.closeRegisterModal();
    },

    forceLowerMail() {
      if (this.formData.email) {
        this.formData.email = this.formData.email.toLowerCase();
      }
    },

    validate() {
      const emailOk = /.+@.+\..+/.test(this.formData.email || "");
      const passOk = (this.formData.password || "").length >= 6;
      const matchOk = this.formData.password === this.formData.password_confirmation;
      const nameOk = (this.formData.fantasy_name || "").trim().length >= 2;
      return emailOk && passOk && matchOk && nameOk;
    }
  }
};
</script>

<style scoped>
label:focus-within {
  border-color: var(--field-focused-border-color);
  box-shadow: var(--field-focused-shadow);
}
input::placeholder,
select:invalid {
  color: var(--placeholder-color);
}

label {
  display: flex;
  align-items: center;
}
.lexend-btn {
  font: inherit;
  cursor: pointer;
}

.error-text {
  font-size: 12px;
  color: #ff5252;
  margin: 6px 0 0 0;
}
</style>
