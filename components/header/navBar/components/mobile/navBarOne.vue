<!-- MobileNavbar.vue -->
<template>
  <div class="mobile-navbar" :style="layout.navBar.mobile.main" translate="no">
    <!-- Logo -->
    <div class="logo-section">
      <a href="/">
        <img :src="typeLogo.items?.[0]?.src || '/suaLogo.png'" alt="Logo" class="logo" />
      </a>
    </div>

    <!-- Área de usuário -->
    <div class="login-section" :style="layout.navBar.mobile.linkStyle" v-if="layout.navBar.mobile.linkList">
      <!-- Logado -->
      <template v-if="user.id">
        <div v-for="(item, index) in layout.navBar.mobile.linkList" :key="index" class="user-link-row">
          <v-input hide-details class="user-link">
            <v-icon v-if="item.name === 'Sair'" @click="setExitDialog(true)" :style="item.icon?.style"
              class="user-link__icon">{{ item.icon?.class }}</v-icon>

            <v-icon v-else :style="item.icon?.style" class="user-link__icon">{{ item.icon?.class }}</v-icon>
            <button v-if="item.name === 'Sair'" @click="setExitDialog(true)" :style="item.style"
              class="user-link__anchor">
              {{ item.name }}
            </button>
            <router-link v-else :to="item.link" :style="item.style" class="user-link__anchor">
              {{ item.name }}
            </router-link>
          </v-input>
        </div>
      </template>

      <!-- Deslogado -->
      <template v-else>
        <v-input hide-details class="user-link">
          <div @click="openLoginModal()"
            style="background-color:#272727; display:flex; align-items:center; justify-content:center; border-radius:1000px; width:50px; height:50px; margin-right:10px;">
            <v-img max-width="18" max-height="18" contain :src="layout.navBar.mobile.login.Icon" />
          </div>

          <button type="button" class="user-link__anchor" :style="layout.navBar.mobile.login.style"
            @click="openLoginModal()">
            {{ layout.navBar.mobile.login.name }}
          </button>
        </v-input>

        <!-- Modais controlados pelo pai (v-models ligados ao Vuex) -->
        <LoginDialog :logo-src="typeLogo.items?.[0]?.src || ''" @login="handleLogin" />

        <ModalRegister :logo-src="typeLogo.items?.[0]?.src || ''" />

        <ModalForget :logo-src="typeLogo.items?.[0]?.src || ''" />
      </template>
    </div>

    <!-- Search -->
    <div class="search-section">
      <div class="search-container">
        <input type="text" placeholder="Buscar" class="search-input" v-model="searchText" @keyup.enter="search" />
       
        <button class="search-btn" @click="search" aria-label="Buscar">
           <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none"
             stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
             <circle cx="11" cy="11" r="8"></circle>
             <path d="m21 21-4.35-4.35"></path>
           </svg>
         </button>
      </div>
    </div>
    

    <!-- Banner -->
    <div class="promo-banner  promo-overlay">
      <div class="promo-content ">
       <div class="promo-title ">
        PROMO DE VERÃO
      </div>
      </div>
    </div>

    <!-- Menu -->
    <nav class="nav-menu" :style="layout.navBar.mobile.categories?.containerStyle">
      <div v-for="(item, index) in navBarList" :key="index" class="nav-item"
        :style="layout.navBar.mobile.categories?.panelStyle">
        <div class="nav-item-header" @click="toggleItem(index)" :style="layout.navBar.mobile.categories?.headerStyle">
          <router-link class="nav-item-text nav-link" :to="`/busca${item.route}`" @click.native.stop
            :style="layout.navBar.mobile.itemStyle">
            {{ item.name }}
          </router-link>

          <svg  v-if="item.children.length > 0" class="chevron-icon" :class="{ 'chevron-open': isOpen(index) }" xmlns="http://www.w3.org/2000/svg"
            width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
            stroke-linecap="round" stroke-linejoin="round" :style="layout.navBar.mobile.categories?.chevronStyle">
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </div>

        <transition name="slide">
          <div v-if="isOpen(index) && item.children" class="nav-submenu"
            :style="layout.navBar.mobile.categories?.contentStyle">
            <div v-for="(child, cIdx) in item.children" :key="cIdx" class="nav-subitem"
              :style="layout.navBar.mobile.categories?.subItemStyle">
              <router-link class="nav-link nav-link--sub" :to="`/busca${child.route}`" @click.native.stop
                :style="layout.navBar.mobile.itemStyle">
                {{ child.name }}
              </router-link>
            </div>
          </div>
        </transition>
      </div>
    </nav>
  </div>
</template>

<script>
import { mapState, mapActions } from "vuex";
import LoginDialog from "../../../../body/userSection/modalFast/ModalLogin.vue";
import ModalRegister from "../../../../body/userSection/modalFast/ModalRegister.vue";
import ModalForget from "../../../../body/userSection/modalFast/ModalForget.vue";

export default {
  name: "MobileNavbar",
  components: { LoginDialog, ModalRegister, ModalForget },

  data() {
    return {
      searchText: "",
      openMap: {},
    };
  },

  computed: {
    ...mapState("Settings", ["navBarList", "typeLogo"]),
    ...mapState("User", ["user", "showLogin", "showRegister", "showForget"]),
    ...mapState("Layouts", ["layout"]),

    // v-models (ligados ao state do módulo User)
    showLoginModal: {
      get() { return this.showLogin; },
      set(v) { v ? this.openLoginModal() : this.closeLoginModal(); },
    },
    showRegisterModal: {
      get() { return this.showRegister; },
      set(v) { v ? this.openRegisterModal() : this.closeRegisterModal(); },
    },
    showForgetModal: {
      get() { return this.showForget; },
      set(v) { v ? this.openForgetModal() : this.closeForgetModal(); },
    },
  },

  methods: {
    ...mapActions("Utils", ["setExitDialog"]),
    ...mapActions("User", [
      "openLoginModal",
      "openRegisterModal",
      "openForgetModal",
      "closeLoginModal",
      "closeRegisterModal",
      "closeForgetModal",
      "login" // se quiser logar de fato aqui
    ]),

    // Menu
    toggleItem(index) { this.$set(this.openMap, index, !this.openMap[index]); },
    isOpen(index) { return !!this.openMap[index]; },

    // Busca
    search() {
      if (this.searchText && this.searchText.length > 0) {
        this.$router.push(`/busca/texto/${this.searchText}`);
        this.searchText = "";
      }
    },

    // Login vindo do modal
    async handleLogin(payload) {
      // Se quiser realmente logar:
      // await this.login(payload);
      this.closeAuthModals();
    },
  },
};
</script>



<style scoped>
.mobile-navbar {
  width: 100% !important;
  background-color: #ffffff;
  font-family: Arial, sans-serif;
  z-index: 20;
  border: 1px solid #e0e0e0;
}

/* Logo */
.logo-section {
  padding: 20px;
  text-align: center;
  border-bottom: 1px solid #e0e0e0;
}

.logo {
  height: auto;
  width: 81px;
}

/* Área usuário/login */
.user-link {
  display: flex;
  align-items: center;
  padding: 6px 0;
}

.user-link-row+.user-link-row {
  border-top: 1px solid rgba(0, 0, 0, 0.06);
}
.promo-title {
  color: #ffffff;
  font-weight: 900;
  font-family: 'Lexend', 'sans-serif' !important;
  font-size: 34px !important;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.promo-overlay {
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(24, 15, 15, 0.568) 20%,
    rgba(0, 0, 0, 0.7) 100%
  );
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 16px;
}

.user-link__icon {
  margin-right: 8px;
  background-color: #000;
  color: #fff;
  padding: 10px;
  border-radius: 50%;
}

.user-link__anchor {
  text-decoration: none;
  background: none;
  border: 0;
  padding: 0;
  font: inherit;
  cursor: pointer;
}

/* Search */
.search-section {
  padding: 15px 20px;
}

.search-container {
  display: flex;
  align-items: center;
  border: 1px solid #cfd6e4;
  border-radius: 6px;
  overflow: hidden;
}

.search-input {
  flex: 1;
  padding: 10px 14px;
  border: none;
  outline: none;
  font-size: 14px;
}

.search-input::placeholder {
  color: #5b6b7f;
}

.search-btn {
  position: absolute;
  background-color: #000;
  border: 1px solid #000;
  padding: 0px;
  right: 0%;
  height: 42px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
}

/* Banner */
.promo-banner {
  margin: 15px 20px;
  background-image: url('https://i.ibb.co/273w1d8B/woman-3857758-1280.jpg');
  border-radius: 8px;
  overflow: hidden;
  min-height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.promo-content {
  text-align: center;
  color: white;
}

/* Menu */
.nav-menu {
  padding: 0 20px 20px;
}

.nav-item {
  border-bottom: 1px solid #e0e0e0;
  cursor: pointer;
}

.nav-item-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 0;
}

.nav-item-text {
  font-size: 15px;
  text-transform: uppercase;
  color: #333;
}

.nav-link {
  text-decoration: none;
}

.chevron-icon {
  color: #666;
  transition: transform .3s ease;
}

.chevron-open {
  transform: rotate(180deg);
}

/* Submenu */
.nav-submenu {
  padding-left: 20px;
  padding-bottom: 10px;
}

.nav-subitem {
  padding: 8px 0;
  font-size: 14px;
  color: #666;
}

.nav-subitem:hover {
  color: #000;
}

/* Slide Transition */
.slide-enter-active,
.slide-leave-active {
  transition: all .3s ease;
  max-height: 500px;
  overflow: hidden;
}

.slide-enter,
.slide-leave-to {
  max-height: 0;
  opacity: 0;
}
</style>
