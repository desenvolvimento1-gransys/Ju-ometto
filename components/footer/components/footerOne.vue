<template>
  <v-footer elevation="0" :style="layout.footer.mainStyle">
    <hr style="width: 100%; color: transparent" />

    <v-container style="max-width: 1600px; margin: 0 auto">
      <v-row justify="center" class="footer-grid">
          <!-- Institucional -->
        <v-col :align="align" class="text-center" cols="12" sm="6" md="3">
          <span class="text-center" :style="layout.footer.titleStyle">Institucional</span>
          <hr class="sep" />
          <p class="m0 text-center">
            <span v-for="(item, index) in layout.footer.institucionalList" :key="index">
              <a :style="item.style" :href="item.route">{{ item.name }}</a>
              <br />
            </span>
          </p>
        </v-col>

       

        <!-- Contato -->
        <v-col :align="align" class="text-center" cols="12" sm="6" md="3">
          <span class="text-center" :style="layout.footer.titleStyle">Contato</span>
          <hr class="sep" />
          <p class="m0 text-center">
            <span v-for="(item, index) in layout.footer.contactList" :key="index">
              <i v-if="item.icon" :style="item.iconStyle" :class="item.icon"></i>
              <span :style="item.style">{{ item.name }}</span>
              <br />
            </span>
          </p>
        </v-col>

       <!-- Pagamentos -->
        <v-col align="center" cols="12" md="3" lg="2" xl="3">
          <span :style="layout.footer.titleStyle">Pagamentos</span>
          <hr class="sep" />
          <payment-div />
        </v-col>

        <!-- Logo + redes -->
        <v-col
          cols="12"
          md="3"
          :style="layout.footer.logoSession.style"
          :align="layout.footer.logoSession.align"
          class="logo-col"
        >
          <img
            :style="layout.footer.logoSession.logoStyle"
            :src="typeLogo.items?.[0]?.src || '/logo.png'"
            alt="Logo do footer"
            class="footer-logo"
          />
          <div class="socials">
            <span v-for="(item, index) in layout.footer.logoSession.midiaLinks" :key="index">
              <a :href="item.href" target="_blank" rel="noopener noreferrer">
                <i :style="item.iconStyle" :class="item.icon"></i>
              </a>
            </span>
          </div>
        </v-col>
      </v-row>
    </v-container>

  </v-footer>
</template>

<script src="./footerjs"></script>

<style scoped>
.m0 {
  margin: 0;
}
.sep {
  width: 25%;
  color: transparent;
  margin-top: 5px;
}

/* Centralizado no mobile, alinhado à esquerda no desktop */
.footer-grid > .v-col {
  text-align: center;
}
@media (min-width: 960px) {
  .footer-grid > .v-col {
    text-align: left;
  }
  .text-center {
    text-align: left !important;
  }
}

/* logo + redes bonitinhos */
.logo-col {
  text-align: center;
}
.footer-logo {
  max-width: 110px;
  height: auto;
}
.socials {
  margin-top: 8px;
}
.socials i {
  font-size: 22px;
  margin: 0 6px;
}

/* barra de baixo */
.bottom-bar {
  width: 100%;
  background: #f3f3f3;
  color: #333;
  margin-top: 8px;
}
.bottom-wrap {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 0;
  font-size: 12px;
}
.bottom-wrap .brand {
  height: 18px;
  opacity: 0.9;
}
.bottom-wrap .left,
.bottom-wrap .center,
.bottom-wrap .right {
  display: flex;
  align-items: center;
  gap: 6px;
}

@media (max-width: 600px) {
  .bottom-wrap {
    flex-direction: column;
    gap: 4px;
    text-align: center;
  }
}

/* remove vestígios dos antigos expansion panels */
.exp-panel >>> .v-expansion-panel,
.exp-panel >>> .v-expansion-panel-header__icon {
  display: none !important;
}
</style>
