<template>
  <div>
    <v-container>
      <!-- Layout unificado responsivo para desktop e mobile -->
      <div v-if="productsWithImgUrl.length > 0">
        <v-row>
          <!-- COLUNA PRINCIPAL: Lista de produtos -->
          <v-col cols="12" md="8">
            <!-- HEADER DO CARRINHO -->
            <v-col cols="12">
              <div class="d-flex align-center justify-space-between" style="border-bottom: 0.5px solid black;">
                <p class="cartTitle">Seu carrinho</p>
                <span class="cartNumber">({{ productsWithImgUrl.length }})</span>
              </div>
            </v-col>

            <!-- LISTA DE PRODUTOS -->
            <v-row 
              v-for="(item, index) in productsWithImgUrl" 
              :key="index"
              :class="layout.cart.cartScreen.list.row.class" 
              :style="layout.cart.cartScreen.list.row.style"
              class="d-flex align-center"
            >
              <!-- IMAGEM DO PRODUTO -->
              <v-col 
                cols="3" 
                sm="3" 
                md="2"
                :style="$vuetify.breakpoint.mdAndUp ? layout.cart.cartScreen.list.img.colStyle : layout.cart.cartScreen.list.mobile.img.colStyle"
                class="d-flex justify-center"
              >
                <router-link 
                  :to="`/produto/${item.id}/${convertToLink(item.name)}`"
                  style="text-decoration: none; color: inherit"
                >
                  <v-img
                    v-if="$vuetify.breakpoint.mdAndUp"
                    :style="layout.cart.cartScreen.list.img.imgStyle"
                    :src="item.imgUrl"
                    alt="Imagem do produto no carrinho"
                  />
                  <img
                    v-else
                    :src="item.imgUrl"
                    alt="Produto"
                    class="thumb-img"
                    :style="layout.cart.cartScreen.list.mobile.img.imgStyle"
                  />
                </router-link>
              </v-col>

              <!-- NOME + ATRIBUTOS + INFO -->
              <v-col 
                cols="6"
                sm="5"
                md="4"
                :align-self="$vuetify.breakpoint.mdAndUp ? layout.cart.cartScreen.list.name.alignSelf : layout.cart.cartScreen.list.mobile.name.alignSelf"
                :style="$vuetify.breakpoint.mdAndUp ? layout.cart.cartScreen.list.name.colStyle : layout.cart.cartScreen.list.mobile.name.colStyle"
                class="pl-3 pl-md-0"
              >
                <p 
                  :style="$vuetify.breakpoint.mdAndUp ? layout.cart.cartScreen.list.name.title.style : layout.cart.cartScreen.list.mobile.name.title.style"
                  :class="$vuetify.breakpoint.mdAndUp ? layout.cart.cartScreen.list.name.title.class : ''"
                >
                  {{ item.name }}
                </p>

                <AtributeComponent 
                  v-if="item.atributes && item.atributes.length > 0" 
                  :data="item.atributes"
                  style="font-size: 13px !important" 
                />

                <!-- Tamanho e Cor -->
                <p 
                  v-show="item.size !== 'N/A'" 
                  :style="$vuetify.breakpoint.mdAndUp ? layout.cart.cartScreen.list.info.size.style : layout.cart.cartScreen.list.mobile.name.info.attrLineStyle"
                  :class="$vuetify.breakpoint.mdAndUp ? layout.cart.cartScreen.list.info.size.class : ''"
                >
                  Tamanho: <span :class="$vuetify.breakpoint.smAndDown ? 'upper' : ''" style="text-transform: uppercase">{{ item.size }}</span>
                </p>
                
                <p 
                  v-show="item.color !== 'N/A'" 
                  :style="$vuetify.breakpoint.mdAndUp ? layout.cart.cartScreen.list.info.color.style : layout.cart.cartScreen.list.mobile.name.info.attrLineStyle"
                  :class="$vuetify.breakpoint.mdAndUp ? layout.cart.cartScreen.list.info.color.class : ''"
                >
                  Cor: {{ item.color }}
                </p>

                <p 
                  v-if="item.balance < 1" 
                  :style="$vuetify.breakpoint.smAndDown ? layout.cart.cartScreen.list.mobile.name.info.indisponivelStyle : 'color: red'"
                >
                  Produto Indisponível
                </p>
              </v-col>

              <!-- QUANTIDADE (DESKTOP) -->
              <v-col 
                v-if="$vuetify.breakpoint.mdAndUp"
                :cols="layout.cart.cartScreen.list.amount.cols" 
                :sm="layout.cart.cartScreen.list.amount.sm"
                :md="layout.cart.cartScreen.list.amount.md" 
                align="center"
              >
                <p :style="layout.cart.cartDialog.list.qtd.labelStyle">Qtd</p>
                <v-text-field 
                  dense 
                  readonly 
                  flat 
                  solo 
                  :hide-details="true" 
                  v-model="item.amount" 
                  label="QTD"
                  type="text" 
                  :style="layout.cart.cartDialog.list.qtd.inputStyle" 
                  class="qtd-input"
                  :disabled="item.balance < 1"
                >
                  <v-icon 
                    small 
                    slot="prepend" 
                    color="black" 
                    :disabled="item.amount < 2"
                    @click="changeItemAmount({ index, amount: item.amount - 1 })"
                  >
                    mdi-minus-circle
                  </v-icon>

                  <v-icon 
                    small 
                    slot="append-outer" 
                    color="black" 
                    :disabled="item.balance < 1"
                    @click="changeItemAmount({ index, amount: item.amount + 1 })"
                  >
                    mdi-plus-circle
                  </v-icon>
                </v-text-field>
              </v-col>

              <!-- PREÇO + AÇÕES (DESKTOP) -->
              <v-col 
                v-if="$vuetify.breakpoint.mdAndUp"
                :align="layout.cart.cartScreen.list.price.colAlign" 
                :cols="layout.cart.cartScreen.list.price.cols"
                :sm="layout.cart.cartScreen.list.price.sm" 
                :md="layout.cart.cartScreen.list.price.md"
              >
                <p 
                  :style="layout.cart.cartScreen.list.price.totalStyle"
                  :class="layout.cart.cartScreen.list.price.totalClass"
                >
                  R$ {{ (item.amount * item.price).toLocaleString('pt-BR', { maximumFractionDigits: 2, minimumFractionDigits: 2 }) }}
                </p>

                <p 
                  :style="layout.cart.cartScreen.list.price.eachStyle"
                  :class="layout.cart.cartScreen.list.price.eachClass"
                >
                  (R$ {{ Number(item.price).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) }} cada)
                </p>

                <p v-if="item.atributesValue > 0">
                  <span>Atributos</span><br />
                  <strong>
                    R${{ item.atributesValue.toLocaleString('pt-BR', { maximumFractionDigits: 2, minimumFractionDigits: 2 }) }}
                  </strong>
                </p>

                <div class="mt-2" style="width:100%; text-align:right;">
                  <button :style="layout.cart.cartScreen.list.removeButton.style" @click="removeItemsForCart(index)">
                    Remover
                  </button>
                </div>
              </v-col>

              <!-- QUANTIDADE + AÇÕES (MOBILE) -->
              <v-col 
                v-if="$vuetify.breakpoint.smAndDown"
                cols="3"
                :class="layout.cart.cartScreen.list.mobile.amount.colClass"
                :align="layout.cart.cartScreen.list.mobile.amount.colAlign"
              >
                <div>
                  <div class="d-flex">
                    <span :style="layout.cart.cartScreen.list.mobile.amount.priceMobileStyle">
                      R$ {{ (item.amount * item.price).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) }}
                    </span>
                  </div>

                  <button 
                    :style="layout.cart.cartScreen.list.mobile.removeButton.style"
                    @click.stop="removeItem(index)"
                  >
                    Remover
                  </button>
                </div>

                <div :style="layout.cart.cartScreen.list.mobile.amount.qtyGroupStyle">
                  <button 
                    :style="[layout.cart.cartScreen.list.mobile.amount.btnQtyStyle, layout.cart.cartScreen.list.mobile.amount.btnMinusExtra]"
                    :disabled="item.amount < 2" 
                    @click.stop="changeItemAmount({ index, amount: item.amount - 1 })"
                    aria-label="Diminuir"
                  >
                    −
                  </button>

                  <span :style="layout.cart.cartScreen.list.mobile.amount.qtyValueStyle">
                    {{ item.amount }}
                  </span>

                  <button 
                    :style="[layout.cart.cartScreen.list.mobile.amount.btnQtyStyle, layout.cart.cartScreen.list.mobile.amount.btnPlusExtra]"
                    :disabled="item.balance < 1" 
                    @click.stop="changeItemAmount({ index, amount: item.amount + 1 })"
                    aria-label="Aumentar"
                  >
                    +
                  </button>
                </div>
              </v-col>
            </v-row>

            <!-- CARROSSEL BUY TOGETHER -->
            <v-row>
              <CarroseulBuyTogether 
                :list="list" 
                @refresh-list="getElementsRelational" 
              />
            </v-row>

            <!-- CARD DE FRETE (MOBILE) -->
            <v-col v-if="$vuetify.breakpoint.smAndDown" cols="12" class="px-0">
              <v-card 
                :class="layout.cart.cartScreen.list.mobile.freightCard.class"
                :style="layout.cart.cartScreen.list.mobile.freightCard.style"
              >
                <Delivery />
              </v-card>
            </v-col>

            <!-- DESCONTO PROGRESSIVO (MOBILE) -->
            <span v-if="$vuetify.breakpoint.smAndDown && config.progressiveDiscount">
              <progressive-discount />
            </span>
          </v-col>

          <!-- COLUNA LATERAL: FRETE + RESUMO (DESKTOP) -->
          <v-col v-if="$vuetify.breakpoint.mdAndUp" cols="12" md="4" class="px-0">
            <v-card class="freight-card mb-4 pa-4 rounded-lg elevation-1" style="background:#fff;">
              <Delivery />

              <v-divider class="my-4"></v-divider>

              <h3 class="freight-title mb-3">Resumo da Compra</h3>

              <div class="freight-line">
                <span class="freight-label">Subtotal</span>
                <span class="freight-value">
                  R${{ totalProductsValue.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) }}
                </span>
              </div>

              <div class="freight-line">
                <span class="freight-label">Frete</span>
                <span class="freight-value">
                  R$ {{ Number(deliveryPrice).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) }}
                </span>
              </div>

              <v-divider class="my-3"></v-divider>

              <div class="freight-line freight-total">
                <span>Total</span>
                <span>
                  R${{ (parseFloat(totalProductsValue) + parseFloat(deliveryPrice)).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) }}
                </span>
              </div>

              <div v-if="layout.cart.cartScreen.resume.info.installments.show" class="freight-installments mb-3">
                ou {{ calcInstallments(totalProductsValue, layout.cart.cartScreen.resume.info.installments.installments) }}x de
                <strong>
                  R$ {{ ((parseFloat(totalProductsValue) + parseFloat(deliveryPrice)) / calcInstallments(parseFloat(totalProductsValue), layout.cart.cartScreen.resume.info.installments.installments)).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) }}
                </strong>
                sem juros
              </div>

              <v-btn 
                :disabled="totalProductsValue == 0" 
                @click="closeOrder()" 
                block 
                height="50"
                class="mt-2 freight-button"
              >
                Continuar
              </v-btn>

              <p class="freight-note mt-4">
                Para evitar o cancelamento da compra, finalize com o nome do titular do cartão.
              </p>
            </v-card>
          </v-col>
        </v-row>

        <!-- RESUMO FIXO (MOBILE) -->
        <div v-if="$vuetify.breakpoint.smAndDown" :style="layout.cart.cartScreen.list.mobile.resume.fixed">
          <div :style="layout.cart.cartScreen.list.mobile.resume.inner">
            <div :style="layout.cart.cartScreen.list.mobile.resume.line">
              <span :style="layout.cart.cartScreen.list.mobile.resume.label">Subtotal:</span>
              <span :style="layout.cart.cartScreen.list.mobile.resume.value">
                R$ {{ totalProductsValue.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) }}
              </span>
            </div>

            <div :style="layout.cart.cartScreen.list.mobile.resume.line">
              <span :style="layout.cart.cartScreen.list.mobile.resume.label">Frete:</span>
              <span :style="layout.cart.cartScreen.list.mobile.resume.value">
                R$ {{ deliveryPrice.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) }}
              </span>
            </div>

            <div v-if="config.progressiveDiscount" :style="layout.cart.cartScreen.list.mobile.resume.line">
              <span :style="layout.cart.cartScreen.list.mobile.resume.label">Desconto:</span>
              <span :style="layout.cart.cartScreen.list.mobile.resume.desconto">
                - R$ {{ calculateProgressiveDiscount.discountValue.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) }}
              </span>
            </div>

            <v-divider class="my-2" />

            <div :style="layout.cart.cartScreen.list.mobile.resume.line">
              <span :style="layout.cart.cartScreen.list.mobile.resume.totalLabel">Total:</span>
              <span :style="layout.cart.cartScreen.list.mobile.resume.totalValue">
                R$ {{ (parseFloat(config.progressiveDiscount ? totalProductsValue - calculateProgressiveDiscount.discountValue : totalProductsValue) + parseFloat(deliveryPrice)).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) }}
              </span>
            </div>

            <v-btn 
              block 
              height="48" 
              :style="layout.cart.cartScreen.list.mobile.resume.cta" 
              @click="closeOrder()"
            >
              Finalizar compra
            </v-btn>
          </div>
        </div>
        <div v-if="$vuetify.breakpoint.smAndDown" :style="layout.cart.cartScreen.list.mobile.resume.spacer"></div>
      </div>

      <!-- CARRINHO VAZIO -->
      <v-row 
        v-else 
        :class="layout.cart.cartScreen.list.row.class" 
        :style="layout.cart.cartScreen.list.row.style"
        justify="center"
      >
        <v-col cols="12" align="center">
          <span :style="layout.cart.cartScreen.noItemIcon.style" :class="layout.cart.cartScreen.noItemIcon.class" />
        </v-col>

        <v-col cols="12" align="center">
          <span :style="layout.cart.cartScreen.emptyText.style">
            {{ layout.cart.cartScreen.emptyText.text }}
          </span>
        </v-col>

        <v-col cols="12" align="center">
          <v-btn :to="'/'" :style="layout.cart.cartScreen.emptyButton.style">
            {{ layout.cart.cartScreen.emptyButton.text }}
          </v-btn>
        </v-col>
      </v-row>

      <FastModalCartDefault :itemCart="reciveProdBuy" :dialog="fastModalCart" />
    </v-container>
  </div>
</template>

<script>
import { mapState, mapActions, mapGetters } from "vuex";
import Delivery from "@/components/body/orderSection/cart/components/delivery";
import AtributeComponent from "@/components/body/orderSection/cart/others/cartProductAtribute";
import FastModalCartDefault from "./FastModalCartDefault.vue";
import CarroseulBuyTogether from "./CarroseulBuyTogether.vue";
import { storeId } from "../../../../../Settings/global";

export default {
  name: "CartScreen",
  components: {
    Delivery,
    AtributeComponent,
    FastModalCartDefault,
    CarroseulBuyTogether
  },
  data() {
    return {
      maximumInstallment: "",
      activeBuyTogether: true,
      choseItems: null,
      minimumValue: "",
      whattsLink: null,
      priceFinal: null,
      pricePix: 0,
      discountValue: 0,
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
    ...mapState("Cart", ["cartDialog", "cartData"]),
    ...mapGetters("Cart", [
      "productsWithImgUrl",
      "totalAmountInCart",
      "totalProductsValue",
      "calculateProgressiveDiscount",
    ]),
    ...mapGetters("Delivery", ["deliveryList", "deliveryPrice"]),
    ...mapGetters("Product", ["installmentResult"]),
    ...mapState("Layouts", ["layout", "config", "fobOptions"]),
    ...mapState("Delivery", ["consult"]),
    ...mapState("BuyTogether", [
      "list",
      "fastModalCart",
      "choseProduct",
      "cartIdPrducts",
    ]),
    reciveProdBuy() {
      return (this.choseItems = this.choseProduct);
    },
  },
  methods: {
    ...mapActions("Cart", [
      "showCartItems",
      "changeItemAmount",
      "removeItem",
      "closeOrder",
    ]),
    ...mapActions("Delivery", ["checkDelivery", "cleanDeliveryState"]),
    ...mapActions("BuyTogether", ["getByCart", "getItemCart"]),


    calcInstallments(value, maxInstallments) {
      return value > 99 ? maxInstallments : 3;
    },

    removeItemsForCart(index) {
      this.removeItem(index);
      this.getElementsRelational();
    },

    SendDataViewCart() {
      if (this.totalProductsValue != 0 && this.productsWithImgUrl.length > 0) {
        const ProductMoreDelivery =
          parseFloat(this.totalProductsValue) + parseFloat(this.deliveryPrice);

        const SendViewCart = {
          value: `${parseFloat(ProductMoreDelivery).toFixed(2)}`,
          items: this.productsWithImgUrl.map((item) => ({
            item_name: item.name,
            item_id: item.id,
            total_price: `${(item.amount * item.price).toFixed(2)}`,
            quantity: `${item.amount}`,
            discount: `${this.$route.params.progressiveDiscount || ""}`,
          })),
        };

        if (SendViewCart.items && SendViewCart.items.length > 0) {
          this.$store.dispatch("GoogleTagEvents/view_cart", SendViewCart);
        } else {
          console.error("No products found in cart for GTM event");
        }
      }
    },

    calculateInstallments() {
      const installmentArray = this.installmentResult(
        parseFloat(this.totalProductsValue) + parseFloat(this.deliveryPrice)
      );
      this.maximumInstallment = installmentArray[0];
      this.minimumValue = installmentArray[1];
    },

    calculateDiscountPix() {
      if (this.paymentRules && this.paymentRules[0]) {
        this.discountValue =
          parseFloat(this.totalProductsValue) *
          (this.paymentRules[0].rate / 100);
      }
    },

    convertToLink(value) {
      return value
        .replace(/_|\/|\s/g, "-")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
    },
    getElementsRelational(newList) {
      if (Array.isArray(newList)) {
        this.list = newList.slice();
        return;
      }
      return this.fetchRelationalFromStore();
    },
    async fetchRelationalFromStore() {
      try {
        const companyId = Number(storeId);

        // CONVERSÃO SEGURA dos IDs dos produtos
        const productIds = this.productsWithImgUrl
          .map(p => {
            if (!p || !p.id) return null;
            const id = Number(p.id);
            return isNaN(id) ? null : id;
          })
          .filter(id => id !== null && id > 0);

        if (productIds.length === 0) {
          console.warn('Nenhum ID de produto válido encontrado');
          this.list = [];
          return;
        }

        console.log('Buscando buy-together para IDs:', productIds);

        const data = await this.$store.dispatch("BuyTogether/getByCart", {
          company_id: companyId,
          product_ids: productIds,
          limit: 16,
        });

        this.list = Array.isArray(data) ? data.slice() : [];

      } catch (error) {
        console.error('Erro em fetchRelationalFromStore:', error);
        this.list = [];
      }
    },

  },
 // No mounted, após as chamadas
mounted() {
  this.showCartItems();
  this.calculateInstallments();
  this.SendDataViewCart();
  this.whattsLink = `${this.layout.floatingIcon.link}&text=Olá, gostaria de confirmar o pagamento do pedido: ${this.$route.params.buyId}`;

  this.getItemCart();
 
    this.getElementsRelational();

    const companyId = Number(storeId);
    if (this.cartIdPrducts && this.cartIdPrducts.length > 0) {
      this.getByCart({
        company_id: companyId,
        product_ids: this.cartIdPrducts,
        limit: 16,
      });
    }
 
},
  watch: {
    deliveryPrice() {
      this.calculateInstallments();
    },
    totalProductsValue() {
      this.calculateInstallments();
      this.SendDataViewCart();
    },
    pricePix() {
      this.calculateDiscountPix();
    },
  },
  beforeDestroy() {
    this.cleanDeliveryState();
  },
};
</script>


<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Lexend:wght@300;400;500;600;700&display=swap');

/* ====== GRID E CARDS (herdados do layout de cima) ====== */
.cart-default {
  max-width: 1260px !important;
  margin: 0 15px !important;
}

.cartTitle {
  font-family: 'lexend', 'sans-serif';
  font-size: 25px;
  font-weight: bold;
  margin-bottom: 0;
}

.cartNumber {
  margin-left: 8px;
  font-weight: 450;
  font-size: 24px;
  font-family: 'lexend', 'sans-serif';
}

.section-title {
  font-size: 20px;
  font-weight: 700;
  color: #1a1a1a;
  letter-spacing: .5px;
  text-align: left;
  margin: 0;
}

/* ====== FREIGHT CARD (desktop) ====== */
.freight-card {
  width: 100%;
  max-width: 100%;
  box-sizing: border-box;
  border-radius: 12px;
}

.freight-title {
  font-size: 18px;
  font-weight: 700;
  color: #111;
  margin: 0;
}

.freight-line {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  padding: 4px 0;
  width: 100%;
  white-space: normal;
  word-break: break-word;
}

.freight-label {
  color: #444;
  font-size: 14px;
  line-height: 1.2;
}

.freight-value {
  font-weight: 600;
  font-size: 14px;
  line-height: 1.2;
  text-align: right;
}

.freight-total {
  font-size: 17px;
  font-weight: 700;
  color: #111;
}

.freight-installments {
  font-size: 13px;
  color: #666;
  line-height: 1.4;
  white-space: normal;
  word-break: break-word;
}

.freight-button {
  background: #111 !important;
  font-weight: 700 !important;
  color: #fff !important;
  letter-spacing: .5px !important;
  border-radius: 10px !important;
}

.freight-note {
  font-size: 12px;
  color: #444;
  line-height: 1.4;
  white-space: normal;
  word-break: break-word;
}



/* ====== ITENS ====== */
.cart-item {
  padding: 12px 0;
}

.cart-thumb .thumb-img {
  border-radius: 12px;
  overflow: hidden;
}

/* Título alinhado com preço na mesma linha (mobile usa só o título) */
.title-price-line {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.item-title {
  margin: 0;
  font-weight: bold;
  font-size: 15px;
}

.attr-line {
  margin: 2px 0;
  color: #6b6b6b;
  font-size: 15px;
}

.upper {
  text-transform: uppercase;
}

.indisponivel {
  color: #e53935;
  font-weight: 600;
  margin-top: 6px;
}

.price-now {
  font-family: 'lexend', 'sans-serif';
  font-weight: bold;
  font-size: 15px;
}

/* Quantidade */
.cart-qty {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

.qty-group {
  display: inline-flex;
  align-items: center;
  gap: 12px;
}

.btn-qty {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  border: 1px solid #d6d6d6;
  background: #fff;
  font-size: 22px;
  line-height: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 1px 0 rgba(0, 0, 0, 0.05);
}

.btn-minus {
  color: #6b6b6b;
  background: #fff;
}

.btn-plus {
  background: #9a1b1b;
  border-color: #9a1b1b;
  color: #fff;
}

.btn-qty:disabled {
  opacity: .4;
  cursor: not-allowed;
}

.qty-value {
  font-weight: bold;
  font-size: 15px;
  min-width: 14px;
  text-align: center;
}

.btn-remove {
  background: transparent;
  border: 0;
  color: #9a1b1b;
  text-decoration: underline;
  font-size: 13px;
  padding: 0;
  cursor: pointer;
}

/* Inputs de quantidade do Vuetify */
.qtd-input>>>input {
  text-align: center;
}

.v-input--selection-controls {
  margin-top: 0 !important;
  padding-top: 0 !important;
}

/* Responsividade básica do carrossel legado (mantido, caso alguém lembre dele) */
@media (max-width: 1264px) {
  .carousel-item {
    width: 33.333% !important;
    min-width: 33.333% !important;
  }
}

@media (max-width: 960px) {
  .carousel-item {
    width: 50% !important;
    min-width: 50% !important;
  }

  .section-title {
    font-size: 18px;
  }
}

@media (max-width: 600px) {
  .carousel-item {
    width: 100% !important;
    min-width: 100% !important;
  }

  .section-title {
    font-size: 16px;
  }
}

@media (max-width: 460px) {
  .cart-default {
    margin: 10px 15px !important;
    max-width: 350px !important;
  }
}

@media (max-width: 360px) {
  .cart-default {
    margin: 10px 15px !important;
    max-width: 300px !important;
  }
}

/* Alguns ajustes extras do seu CSS */
.txt-freight-buyer {
  color: red;
  font-size: 12px !important;
}

@media screen and (max-width: 959px) {
  .text-FOB {
    top: 75px !important;
  }
}
</style>
