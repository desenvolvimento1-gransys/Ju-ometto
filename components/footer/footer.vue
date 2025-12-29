<template>
  <span translate="no">
    <cookie-law></cookie-law>
    <footer-one />
    <div>
      <div class="marca-dagua">
        <v-row class="pt-4 pb-8 pl-4" justify="center" align="center">
          <v-col align="center"  cols="12" md="4">
            <i class="far fa-copyright"></i>
            {{ layout.footer.copyrightSession.copyright }}
            </v-col>
          <v-col align="center"  cols="4">
            <i class="mdi mdi-shield-lock-outline"></i> 
            {{ layout.footer.copyrightSession.security }}
            </v-col>
          <v-col cols="4" align="center">
            <a href="https://atheriumcode.com.br/" target="_blank" rel="noopener noreferrer">
              <img
              height="auto"
              width="70px"
              src="https://granshopping.s3.amazonaws.com/files/logoGranSys.png"
              alt="Logo"
              />
            </a>
          </v-col>
        </v-row>
      </div>
    </div>
    </span>
</template>

<script>
import FooterOne from "@/components/footer/components/footerOne";
import { mapState } from "vuex";
import CookieLaw from "@/components/utils/cookieLaw";

export default {
  components: {
    FooterOne,
    CookieLaw,
  },
  computed: {
    ...mapState("Layouts", ["layout"]),
  },
};
</script>