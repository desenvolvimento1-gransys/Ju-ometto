<template>
  <span>
    <cart-dialog />

    <div class="freight-card">
      <!-- TÍTULO -->
      <p class="freight-title">Frete:</p>

      <!-- INPUT CEP + LINK -->
      <div class="cep-row">
        <v-text-field
          v-model="cep"
          class="cep-input"
          type="text"
          label="CEP"
          solo
          flat
          dense
          hide-details
          @input="onCepInput"
        />
        <a
          class="cep-help-link"
          target="_blank"
          :href="config.externalSites.correios"
        >
          {{ layout.cart.cartScreen.resume.freight.checkCepLink.text }}
        </a>
      </div>


      <!-- LOADING -->
      <div v-if="spinner" class="freight-loading">
        <v-progress-circular :size="32" indeterminate />
      </div>

      <!-- OPÇÕES: só expande quando CEP completo -->
      <div v-else>
        <v-radio-group
          v-if="cepValid"
          v-model="deliveryType"
          class="freight-options"
        >
          <div v-for="(item, index) in deliveryList" :key="index" class="freight-option">
            <v-radio
              :value="item.type"
              class="freight-radio"
              color="#7E100B"
            >
              <template #label>
                <span class="freight-label">{{ item.text }}</span>
              </template>
            </v-radio>

            <!-- bloco FOB auxiliar (quando aplicável) -->
            <div
              v-if="fobOptions.addFreightByTheBuyeinDelivery && item.type === 'fob'"
              class="fob-inline"
            >
              <span
                v-if="fobOptions.AddtextFreightByFOBinDelivery"
                class="txt-freight-buyer"
              >
                {{ fobOptions.addTextFobinDelivery }}
              </span>
              <a
                v-if="fobOptions.buttonFreightByTheBuyer"
                target="_blank"
                :href="whattsLink"
                class="fob-button-link"
              >
                {{ fobOptions.textButtonFreightByTheBuyer }}
              </a>
            </div>
          </div>
        </v-radio-group>

        <!-- Placeholder discreto enquanto CEP incompleto -->
        <div v-else class="freight-placeholder">
          Informe seu CEP completo para ver as opções de entrega.
        </div>
      </div>
    </div>
  </span>
</template>

<script>
import { mapState, mapActions, mapGetters } from "vuex";
import cartDialog from "@/components/body/orderSection/cart/components/cartDialogFretch";

export default {
  components: { cartDialog },
  data() {
    return {
      cep: null,
      sendAddress: null,
      whattsLink: null,
    };
  },
  computed: {
    deliveryType: {
      get() {
        return this.$store.state.Delivery.deliveryType;
      },
      set(value) {
        this.$store.commit("Delivery/SET_DELIVERYTYPE", value);
      },
    },
    cepValid() {
      return /^\d{5}-\d{3}$/.test(this.cep || "");
    },
    ...mapGetters("Delivery", ["deliveryList"]),
    ...mapGetters("Cart", ["totalProductsValue"]),
    ...mapState("Layouts", ["config", "layout", "fobOptions"]),
    ...mapState("Delivery", ["consult", "spinner"]),
    ...mapState("Addressess", ["list"]),
    ...mapState("Order", ["sendAddressId"]),
  },
  watch: {
    sendAddressId() {
      const selected = this.list.find(i => i.id === this.sendAddressId);
      if (selected) {
        this.cep = this.formatCep(selected.cep || "");
        this.tryDelivery();
      }
    },
    list(val) {
      if (val && val.length) {
        const last = val[val.length - 1];
        this.cep = this.formatCep(last.cep || "");
        this.tryDelivery();
      }
    },
    cep(val) {
      // quando validou, dispara o cálculo
      if (this.cepValid) this.tryDelivery();
    }
  },
  methods: {
    ...mapActions("Delivery", ["checkDelivery"]),
    ...mapActions("Addressess", ["setList"]),
    onCepInput(v) {
      this.cep = this.formatCep(v);
    },
    formatCep(v) {
      const digits = String(v || "").replace(/\D/g, "").slice(0, 8);
      if (digits.length <= 5) return digits;
      return `${digits.slice(0, 5)}-${digits.slice(5)}`;
    },
    tryDelivery() {
      if (this.cepValid) this.checkDelivery(this.cep);
    }
  },
  beforeMount() {
    this.setList();
  },
  mounted() {
    this.whattsLink = `${this.layout.floatingIcon.link}&text=Olá, gostaria de cotar o frete do pedido: ${this.$route.params.buyId}`;
  },
};
</script>

<style scoped>
.freight-card {
  background: #fff;
}

.freight-title {
  color: #6b7280; /* cinza */
  font-weight: 700;
  font-size: 20px;
  margin: 0 0 8px 0;
}

.cep-row { display: flex; flex-direction: column; gap: 4px; }

/* Input estilo sublinhado, texto vermelho */
.cep-input >>> .v-input__slot {
  background: transparent !important;
  box-shadow: none !important;
  border-bottom: 1px solid #cfd8e3 !important;
  padding-left: 0 !important;
  padding-right: 0 !important;
}
.cep-input >>> .v-label { color: #9aa3af !important; }
.cep-input >>> input {
  color: #a40000 !important;
  font-weight: 700;
}

/* Link “Não sei o meu CEP” */
.cep-help-link {
  color: #a40000;
  text-decoration: underline;
  font-size: 12px;
  width: fit-content;
}

/* Lista de opções */
.freight-options { margin-top: 6px; }
.freight-option {
  border-radius: 10px;
  padding: 10px 12px;
  margin-bottom: 8px;
}
.freight-radio >>> .v-input--selection-controls__ripple { display: none; }
.freight-label {
  color: #4b5563;
  font-size: 14px;
}

/* FOB inline */
.fob-inline { margin-left: 44px; margin-top: -6px; }
.txt-freight-buyer { font-size: 12px; color: #374151; display: block; }
.fob-button-link {
  color: #a40000;
  font-weight: 700;
  font-size: 12px;
  text-decoration: underline;
}

/* Loading e placeholder */
.freight-loading { display: grid; place-items: center; padding: 8px 0; }
.freight-placeholder {
  color: #9aa3af;
  font-size: 13px;
  padding: 6px 2px 2px;
}

@media (max-width: 640px) {
  .fob-inline { margin-left: 36px; }
}
</style>
