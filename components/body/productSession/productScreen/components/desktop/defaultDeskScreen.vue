<template>
  <div v-if="!load" :style="layout.productPage.mainStyle">
    <v-row no-gutters justify="center">
     <v-col :style="layout.productPage.availableImgColStyle" cols="12" md="7">
        <v-row no-gutters justify="center">
          <v-col cols="3" class="mr-5">
            <v-row no-gutters justify="end" class="thumbnail-sizing">
              <v-col cols="12" lg="8" class="thumbnail-scroll">
                <span v-for="(item, index) in availablesImgs" :key="index">
                  <v-card
                    tile
                    :style="layout.productPage.availableImgCardStyle"
                    @click="setSelectedImg(item.name)"
                    class="mb-5"
                  >
                    <v-img
                      contain
                      class="thumbnail"
                      :style="layout.productPage.availableImgStyle"
                      :src="item.url300px"
                      aspect-ratio="0.9"
                      alt="Thumbnail da imagem do produto"
                    ></v-img>
                  </v-card>
                </span>
              </v-col>
            </v-row>
          </v-col>
          <v-col
            :style="layout.productPage.selectedImgColStyle"
            class="no-padding"
            cols="8"
            xl="7"
          >
            <zoom-on-hover
              class="magnifier"
              :img-normal="selectedUrlImg.highQuality"
              :scale="1.5"
            />
          </v-col>
        </v-row>
      </v-col>
      <v-col
        class="no-padding product-title"
        :style="layout.productPage.informationColStyle"
        cols="4"
      >
        <p
          :style="layout.productPage.productNameStyle"
          :class="layout.productPage.productNameClass"
        >
          {{ product.name }}
        </p>
       
        <p
          v-if="config.product.showBrandInProductPage"
          :style="layout.productPage.brand.style"
          :class="layout.productPage.brand.class"
        >
          Marca: {{ product.brand_name }}
        </p>
        <p
          v-if="layout.productPage.ref.show"
          :style="layout.productPage.ref.style"
          :class="layout.productPage.ref.class"
        >
          Ref: {{ product.ref }}
        </p>
        <p
          v-if="product.balance < 1"
          :style="layout.productPage.noStock.style"
          :class="layout.productPage.noStock.class"
        >
          {{ layout.productPage.noStock.name }}
        </p>
        <div
          v-if="
            availablesCodeColors[0] &&
            (config.product.showColorIfOnlyOne ||
              availablesCodeColors.length > 1) &&
            product.balance > 0 &&
            !(
              availablesCodeColors.length == 1 &&
              selectedColorName == 'N/A' &&
              !config.product.showColorIfNA
            )
          "
          :style="layout.productPage.color.mainStyle"
        >
          <p
            :style="layout.productPage.color.titleStyle"
            :class="layout.productPage.color.titleClass"
          >
            Cores Disponiveis :
          </p>
          <span v-for="(item, index) in availablesCodeColors" :key="index">
            <v-btn
              tile
              v-if="item"
              @click="setSelectedColor(item)"
              :style="
                setColorBtnStyle(
                  layout.productPage.color.btnStyle,
                  item,
                  layout.productPage.color.selectedBtnStyle
                )
              "
              :class="layout.productPage.color.btnClass"
              class="mr-2"
            ></v-btn>
            <!-- </span> -->
          </span>
          <p class="mt-3" style="font-size: 22px;">{{ selectedColorName }}</p>
        </div>
        <div
          v-if="
            ordenateAvailablesSizes[0] &&
            (config.product.showSizeIfOnlyOne ||
              ordenateAvailablesSizes.length > 1) &&
            product.balance > 0 &&
            !(
              ordenateAvailablesSizes.length == 1 &&
              ordenateAvailablesSizes[0] == 'N/A' &&
              !config.product.showSizeIfNA
            )
          "
          :style="layout.productPage.size.mainStyle"
        >
          <p
            :style="layout.productPage.size.titleStyle"
            :class="layout.productPage.size.titleClass"
          >
            Tamanhos Disponiveis :
          </p>

          <span v-for="(item, index) in ordenateAvailablesSizes" :key="index">
            <v-btn
              tile
              v-if="item"
              class="mr-2"
              :style="
                setSizeBtnStyle(
                  layout.productPage.size.btn.defaultStyle,
                  layout.productPage.size.btn.selectedStyle,
                  item,
                  !enabledSizes.includes(item),
                  layout.productPage.size.btn.disabledStyle
                )
              "
              @click="setSelectedSize(item)"
              :disabled="!enabledSizes.includes(item)"
            >
              {{ item }}
            </v-btn>
          </span>
        </div>
        <warn-me btntext="Seu tamanho já esgotou ?" :small="true" />
          <!-- Adicionando mensagem de urgência para estoque baixo - Mobile -->
        <div v-if="product.balance > 0 && product.balance <= 5" class="urgency-badge-mobile">
          <div class="urgency-content">
            <v-icon small color="#FF6B35" class="urgency-icon-mobile">mdi-alert-circle</v-icon>
            <span class="urgency-text-mobile">
              Corre! Apenas {{  parseFloat(product.balance).toLocaleString("pt-BR", {
                  maximumFractionDigits: 2,
                  minimumFractionDigits: 0,
                })}} {{ product.balance === 1 ? 'unidade' : 'unidades' }} em estoque
            </span>
          </div>
        </div>
        <div :style="layout.productPage.priceAndBuy.mainStyle">
          <v-row>
            <v-col cols="5" class="mt-4">
              <span
                v-if="
                  product.actived_promotions &&
                  product.actived_promotions.length >= 1
                "
                ><strike>
                  R$
                  {{
                    (
                      parseFloat(product.actived_promotions[0].discount_value) +
                      parseFloat(product.price)
                    ).toLocaleString("pt-BR", {
                      maximumFractionDigits: 2,
                      minimumFractionDigits: 2,
                    })
                  }}
                </strike>
              </span>
              <p :style="layout.productPage.priceAndBuy.priceStyle">
                R$
                {{
                  parseFloat(product.price).toLocaleString("pt-BR", {
                    maximumFractionDigits: 2,
                    minimumFractionDigits: 2,
                  })
                }}
              </p>
              <p
                v-if="layout.productPage.priceAndBuy.installments"
                :style="layout.productPage.priceAndBuy.installmentStyle"
              >
                ou {{ maximumInstallment }}x de R${{ minimumValue }}
              </p>
            </v-col>
            <v-col cols="7" align-self="center">
              <v-btn
                @click="setGridIdAndAddItemInCart() "
                :disabled="product.balance < 1"
                :style="layout.productPage.priceAndBuy.buyBtnStyle"
                >Comprar</v-btn
              >
            </v-col>

            <v-col v-if="product.balance === 0" cols="12">
                  <div class="ml-0">
                    <h3 class="grey--text">Produto esgotado</h3>
                    <p>
                      <warn-me btntext="Avise-me quando chegar" />
                    </p>
                  </div>
             </v-col>

            <v-col cols="12">
              <deliveryCalculator />
            </v-col>
          </v-row>
        </div>
        <v-col cols="12" class="px-0" no-gutters>
          <div :style="layout.productPage.description.mainStyle">
            <div
              class="description-box"
              @click="toggleExpand"
              :class="{ expanded: isExpanded }"
            >
              <p class="d-flex align-center" :style="layout.productPage.description.titleStyle">
                <v-icon color="black">
                  mdi-list-box-outline
                </v-icon>
                Descrição:
                <span
                  class="chevron-icon mdi"
                  :class="isExpanded ? 'mdi-chevron-up' : 'mdi-chevron-down'"
                ></span>
              </p>

              <p class="description-text">
                {{ product.description }}
              </p>
            </div>
          </div>
        </v-col>
      </v-col>
    </v-row>
  </div>
</template>

<script>
import { mapState, mapActions, mapGetters } from "vuex";
// import imgMagnifier from "@/components/utils/imgMagnifier";
import deliveryCalculator from "@/components/body/productSession/productScreen/components/others/deliveryCalculator";
import WarnMe from "../others/warnMe.vue";

export default {
  components: {
    // imgMagnifier,
    WarnMe,
    deliveryCalculator,
  },
  data: function () {
    return {
      maximumInstallment: "",
      minimumValue: "",
      isExpanded: false,
    };
  },
  computed: {
    ...mapState("Product", [
      "product",
      "load",
      "selectedColor",
      "selectedSize",
      "modalFast"
    ]),
    ...mapState("Layouts", ["layout", "config"]),
    ...mapGetters("Product", [
      "selectedUrlImg",
      "availablesImgs",
      "availablesCodeColors",
      "ordenateAvailablesSizes",
      "enabledSizes",
      "selectedColorName",
      "installmentResult",
    ]),
  },
  methods: {
    ...mapActions("Product", [
      "setSelectedImg",
      "setSelectedColor",
      "setSelectedSize",
      "setGridIdAndAddItemInCart",
    ]),
    setColorBtnStyle(style, bgColor, selectedBtnStyle, selected) {
      if (bgColor == this.selectedColor) {
        return {
          ...selectedBtnStyle,
          background: bgColor,
        };
      } else {
        return {
          ...style,
          background: bgColor,
        };
      }
    },
     toggleExpand() {
      this.isExpanded = !this.isExpanded;
    },
    setSizeBtnStyle(
      defaultStyle,
      selectedStyle,
      size,
      disabled,
      disabledStyle
    ) {
      if (disabled) {
        return disabledStyle;
      } else {
        if (size == this.selectedSize) {
          return selectedStyle;
        } else {
          return defaultStyle;
        }
      }
    },
  },
  mounted: function () {
    const installmentArray = this.installmentResult();
    this.maximumInstallment = installmentArray[0];
    this.minimumValue = installmentArray[1];
  },
};
</script>

<style scoped>

.urgency-badge-mobile {
  width: 100%;
  margin: 10px 0 16px 0;
  animation: urgencySlideIn 0.5s ease-out;
}

.urgency-content {
  display: flex;
  align-items: center;
  gap: 8px;
  background: linear-gradient(135deg, #FFF5F2 0%, #FFE8E0 100%);
  border-left: 4px solid #FF6B35;
  border-radius: 10px;
  padding: 12px 16px;
  box-shadow: 0 3px 10px rgba(255, 107, 53, 0.15);
  animation: urgencyPulseMobile 2.5s ease-in-out infinite;
}

.urgency-icon-mobile {
  flex-shrink: 0;
  animation: urgencyBounce 1.5s ease-in-out infinite;
}

.urgency-text-mobile {
  font-family: 'Poppins', sans-serif;
  font-size: 13px;
  font-weight: 600;
  color: #D84315;
  line-height: 1.3;
  letter-spacing: 0.2px;
}

@keyframes urgencySlideIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes urgencyPulseMobile {
  0%, 100% {
    box-shadow: 0 3px 10px rgba(255, 107, 53, 0.15);
  }
  50% {
    box-shadow: 0 5px 15px rgba(255, 107, 53, 0.3);
  }
}

@keyframes urgencyBounce {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.1);
  }
}
.description-text {
  font-family: 'Poppins', sans-serif;
  font-size: 15px;
  color: #4b5563;
  line-height: 1.5;
  max-height: none;
  overflow: hidden;
  transition: max-height .3s ease;
}
.product-title { line-height: 1.2;  font-family: 'Lexend', sans-serif !important;
  font-weight: 300 !important; /* Light */
  font-size: 25px !important;
  line-height: 1 !important; /* equivalente a 100% */
  letter-spacing: 0 !important; }
button:focus,
button:active {
  border: 1px solid black;
  background: none;
  outline: none;
  padding: 0;
}

.thumbnail-scroll {
  max-height: 680px;        /* ajusta o valor que você achar melhor */
  overflow-y: auto;
  overflow-x: hidden;
}

/* não precisa limitar o row externo */
.thumbnail-sizing {
  max-height: none;
  height: auto;
  overflow: visible;
}

.thumbnail >>> .v-image__image {
  background-position: center top !important;
}

/* .magnifier >>> .v-image__image {
  background-position: center top !important;
} */

.magnifier {
  max-height: 750px;
  object-fit: contain !important;
}

.magnifier:hover {
  border: 2px solid black;
  cursor: zoom-in;
}

.magnifier >>> .normal {
  background-position: center top !important;
  height: 100%;
  object-fit: contain !important;
}


.description-box {
  max-height: 50px;
  overflow: hidden;
  transition: max-height 0.5s ease;
  cursor: pointer;
  background-color: #ffffff;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 10px;
}

.description-box.expanded {
  max-height: 500px;
  overflow-y: auto;
}
.aside-thumbs {
  padding-right: 16px;
}

@media (min-width: 960px) {
  .aside-thumbs {
    position: sticky;
    top: 80px;                 /* ajusta conforme teu header */
    align-self: flex-start;
    max-height: calc(100vh - 100px);
    overflow: hidden;          /* scroll só no grid interno */
    flex: 0 0 120px;           /* largura fixa da coluna */
    max-width: 120px;
  }
}

/* grid vertical de thumbs com scroll interno */
.thumbs-grid {
  display: grid;
  grid-auto-rows: 96px;
  gap: 12px;
  overflow-y: auto;
  padding-right: 4px;          /* respiro pro scrollbar */
}

/* cartão/thumbnail consistente */
.thumb-card {
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #eee;
  cursor: pointer;
  transition: transform .15s ease, box-shadow .15s ease, border-color .15s ease;
  background: #fff;
}
.thumb-card:hover {
  transform: translateY(-1px);
  box-shadow: 0 2px 10px rgba(0,0,0,.06);
  border-color: #ddd;
}

.thumb-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}


/* coluna da imagem principal garante que não encolhe esquisito */
.selected-image-col {
  min-width: 0; /* evita overflow do zoom-on-hover */
}


/* Mobile: lateral deixa de ser sticky e ocupa 100% (vira grid de 4 colunas) */
@media (max-width: 959px) {
  .aside-thumbs {
    position: static;
    top: auto;
    max-height: none;
    max-width: none;
    flex: 1 1 auto;
    padding-right: 0;
    margin-bottom: 12px;
  }
  .thumbs-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    grid-auto-rows: 72px;
    gap: 10px;
  }
}
</style>