<template>
  <span v-if="!load">
    <v-row :style="layout.productPage.mobile.mainRowStyle">
      <!-- Imagem principal -->
      <v-col :style="layout.productPage.mobile.selectedImgColStyle"  class="no-padding pa-0" cols="12">
        <div min-height="350px !important" style="height: 350px;"  max-height="450px !important">
        <v-img v-if="selectedUrlImg.highQuality" class="absoluteImage" :src="selectedUrlImg.highQuality"
          :lazy-src="selectedUrlImg.lowQuality" :aspect-ratio="0.75" 
          alt="Imagem do produto">
          <v-card class="thumbs-card">
            <div class="thumbs-scroll">
              <div v-for="(item, index) in computedThumbs" :key="index"
                :class="['thumb-item', { active: selectedImg === item.name }]" @click="handleThumbClick(item)">
                <v-img :src="item.url300px" height="67" width="67" class="thumb-img" />

                <!-- Overlay "+X" apenas no card de mais itens -->
                <div v-if="item.more" class="thumb-more">
                  +{{ item.more }}
                </div>
              </div>
            </div>
          </v-card>
        </v-img>
        </div>
      </v-col>


      <!-- Detalhes seguindo a estrutura do mock -->
      <v-col cols="12" class="product-details px-0">

        <!-- Título -->
        <p class="my-2 product-title" :style="layout.productPage.mobile.productNameStyle"
          :class="layout.productPage.mobile.productNameClass">
          {{ product.name }}
        </p>

         

        <!-- Preço / Parcelas -->
        <div class="price-line">
          <div class="d-flex aling-center items-center">
            <p class="price-current" :style="layout.productPage.mobile.priceAndBuy.priceStyle">
              R$
              {{
                parseFloat(product.price).toLocaleString("pt-BR", {
                  maximumFractionDigits: 2,
                  minimumFractionDigits: 2,
                })
              }}
            </p>
            <p class="d-flex align-center mb-0 ml-2 vist">
              A vista!
            </p>
          </div>


          <div v-if="layout.productPage.mobile.priceAndBuy.installments" class="installments"
            :style="layout.productPage.mobile.priceAndBuy.installmentStyle">
            {{ maximumInstallment }}x de R${{ minimumValue }} Sem juros!
          </div>
        </div>

        <!-- Tamanhos -->
        <div v-if="
          ordenateAvailablesSizes[0] &&
          (config.product.showSizeIfOnlyOne || ordenateAvailablesSizes.length > 1) &&
          product.balance > 0 &&
          !(
            ordenateAvailablesSizes.length == 1 &&
            ordenateAvailablesSizes[0] == 'N/A' &&
            !config.product.showSizeIfNA
          )
        " class="section">
          <div class="section-title">Tamanhos:</div>

          <div class="sizes-wrap">
            <span style="max-width: 40px;" class="ml-0" v-for="(item, index) in ordenateAvailablesSizes" :key="index">
              <v-btn tile v-if="item" class="size-btn " max-width="120px" :style="setSizeBtnStyle(
                layout.productPage.mobile.size.btn.defaultStyle,
                layout.productPage.mobile.size.btn.selectedStyle,
                item,
                !enabledSizes.includes(item),
                layout.productPage.mobile.size.btn.disabledStyle
              )
                " @click="setSelectedSize(item)" :disabled="!enabledSizes.includes(item)">
                {{ item }}
              </v-btn>
            </span>
          </div>
        </div>

        <!-- Cores -->
        <div v-if="
          availablesCodeColors[0] &&
          (config.product.showColorIfOnlyOne || availablesCodeColors.length > 1) &&
          product.balance > 0 &&
          !(
            availablesCodeColors.length == 1 &&
            selectedColorName == 'N/A' &&
            !config.product.showColorIfNA
          )
        " class="section">
          <div class="section-title">
            Cor: <span class="color-name">{{ selectedColorName }}</span>
          </div>

          <div class="colors-wrap">
            <v-btn v-for="(item, index) in availablesCodeColors" :key="index" tile class="color-swatch"
              @click="setSelectedColor(item)" :style="setColorBtnStyle(
                layout.productPage.mobile.color.btnStyle,
                item,
                layout.productPage.mobile.color.selectedBtnStyle
              )
                " :class="layout.productPage.mobile.color.btnClass" />
          </div>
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


        <!-- Frete (CEP) -->
        <div class="section py-4">
          <!-- <div class="section-title">Frete</div> -->
          <!-- Usa seu componente, mas dentro do bloco para layout -->
          <deliveryCalculator class="frete-block" />
          <!-- Se quiser um campo estilo sublinhado, deixe o deliveryCalculator renderizar assim;
               caso não o faça, substitua por um v-text-field solo/flat. -->
        </div>

        <!-- Descrição -->
        <!-- Descrição -->
        <div class="section ">
          <div class="section-title">Descrição</div>

          <div class="description-wrapper">
            <p class="description-text" :class="{ collapsed: !isExpanded }">
              {{ product.description }}
            </p>
            <div class="show-more-wrapper">
              <v-btn v-if="product.description.length > 200" class="btn-show-more" tile outlined @click="toggleExpand">
                {{ isExpanded ? 'VER MENOS' : 'VER MAIS' }}
              </v-btn>
            </div>
          </div>
        </div>


      </v-col>
      <v-col cols="12" class="pa-0" style=" z-index: 9999 !important  ;">
        <div :style="layout.productPage.mobile.priceAndBuy.mainStyle" class="cardBuyWrapper">

          <v-row no-gutters>

            <!-- QUANTIDADE -->
            <v-col cols="4" class="mr-5">
              <div style="
                display: flex;
                align-items: center;
                justify-content: space-between;
                border: 1px solid #ddd;
                border-radius: 8px;
                padding: 10px 14px;
                background: #fff;

               
              ">
                <button style="
                  background: transparent;
                  border: none;
                  font-size: 20px;
                  cursor: pointer;
                " @click="quantity > 1 && quantity--">
                  -
                </button>

                <span style="font-weight: 600;">{{ quantity }}</span>

                <button style="
                  background: transparent;
                  border: none;
                  font-size: 20px;
                  cursor: pointer;
                " @click="quantity++">
                  +
                </button>
              </div>
            </v-col>

            <!-- BOTÃO ADICIONAR AO CARRINHO -->
            <v-col cols="7">
              <v-btn block height="55" style="
                background: #a40000;
                color: white;
                font-weight: 600;
                border-radius: 8px;
              " @click="setGridIdAndAddItemInCart() " :disabled="product.balance < 1">
                Comprar
              </v-btn>
            </v-col>

          </v-row>
        </div>
      </v-col>

    </v-row>
  </span>
</template>

<script>
import { mapState, mapActions, mapGetters } from "vuex";
import deliveryCalculator from "@/components/body/productSession/productScreen/components/others/deliveryCalculator";
import WarnMe from "../others/warnMe.vue";

export default {
  components: {
    deliveryCalculator,
    WarnMe
  },
  data: function () {
    return {
      maximumInstallment: "",
      minimumValue: "",
      isExpanded: false,
      quantity: 1,
      selected: 0,

      maxThumbs: 4,       // limite de thumbs visíveis
      showAllThumbs: false,
    };
  },
  computed: {
    ...mapState("Product", ["product", "load", "selectedColor", "selectedSize"]),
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

    computedThumbs() {
      const imgs = this.availablesImgs || [];
      const total = imgs.length;

      // Se for para mostrar tudo ou tiver poucas imagens, retorna normal
      if (this.showAllThumbs || total <= this.maxThumbs) {
        return imgs;
      }

      // Limita a quantidade, usando o último card como "+X"
      const visible = imgs.slice(0, this.maxThumbs);
      const hiddenCount = total - this.maxThumbs;

      if (hiddenCount <= 0) {
        return visible;
      }

      // Clona o último item visível e adiciona a flag "more"
      const last = visible[visible.length - 1];

      return [
        ...visible.slice(0, visible.length - 1),
        {
          ...last,
          more: hiddenCount,
        },
      ];
    },
  },
  methods: {
    ...mapActions("Product", [
      "setSelectedImg",
      "setSelectedColor",
      "setSelectedSize",
      "setGridIdAndAddItemInCart",
    ]),
    handleThumbClick(item) {
      // Se for o card "mais X", apenas expande
      if (item.more) {
        this.showAllThumbs = true;
        return;
      }

      // Clique normal: troca imagem
      this.setSelectedImg(item.name);
    },
    toggleExpand() {
      this.isExpanded = !this.isExpanded;
    },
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
    setSizeBtnStyle(defaultStyle, selectedStyle, size, disabled, disabledStyle) {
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
.vist {
  font-family: 'lexend', 'sans-serfi';
  font-size: 19px;
  font-weight: 400;
}

.description-box {
  max-height: 50px;
  overflow: hidden;
  transition: max-height 0.5s ease;
  cursor: pointer;
  background-color: #f9f9f9;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 10px;
}

.description-box.expanded {
  max-height: 500px;
  overflow-y: auto;
}
.absoluteImage{
  left: 0px;
  top: 0px;
  z-index: 9;
  position: absolute;
  max-height: 450px;
  min-height: 450px;
  border-radius: 0 0 15px 15px;
  width: 460px;
}
button:focus,
button:active {
  border: 1px solid black;
  background: none;
  outline: none;
  padding: 0;
}

.txt-freight-buyer-mobile {
  color: rgb(0, 0, 0);
  font-size: 16px;
}

.cardBuyWrapper {
  position: fixed;
  left: 0;
  right: 0;
  bottom: -20px;
  height: 101px;
  background: #ffffff;
  display: flex;
  align-items: center;
  padding: 15px 20px;
  box-shadow: 0 -2px 12px rgba(0, 0, 0, 0.08);
  z-index: 100;
}

.gs-color-btn {
  position: relative;
  box-sizing: inherit;
  min-width: 0 !important;
  width: 32px !important;
  height: 32px !important;
  padding: 3px !important;
  margin: 0 6px 4px 0;
  border-radius: 50%;
  box-shadow: none;
  overflow: hidden;
  border: 1px solid black;
}

.gs-second-color {
  position: absolute;
  width: 32px;
  height: 32px;
  left: 100%;
  transform: skew(45deg) translate(-45%);
  transition: opacity 0.2s cubic-bezier(0.4, 0, 0.6, 1);
}

.btn-Description {
  color: black !important;
  text-transform: uppercase;
  margin: 10px;
}

.txtDescriptionCard {
  padding: 10px 20px 40px 20px;
}

.thumbs-card {
  position: absolute;
  bottom: 12px;
  /* mais previsível que top: 76% */
  left: 50%;
  transform: translateX(-50%);
  /* centraliza no meio da imagem */

  padding: 8px 10px;
  background: #ffffff;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);

  max-width: 320px;
  /* largura máxima do bloco */
  width: auto;
  /* pra não ficar minúsculo com 1 thumb */

  overflow: hidden;
  /* esconde sobra vertical; horizontal fica no scroll interno */
  z-index: 5;
}

.thumbs-scroll {
  display: flex;
  align-items: center;
  justify-content: center;
  /* centraliza quando tem poucas thumbs */

  gap: 10px;
  padding: 0 4px;

  width: 100%;
  max-width: 100%;
  overflow-x: auto;
  /* scroll quando passar do max-width */
  scroll-behavior: smooth;
}

.thumb-more {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  /* cobre só o card, não 324px */
  height: 100%;
  backdrop-filter: brightness(0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  color: #fff;
  font-weight: bold;
}

.thumb-item {
  position: relative;
  flex: 0 0 67px;
  /* largura fixa */
  width: 67px;
  height: 67px;
  border-radius: 12px;
  border: 2px solid transparent;
  overflow: hidden;
  cursor: pointer;
  transition: border-color 0.2s;
}

.thumb-item.active {
  border-color: #a31612;
  /* Vermelho igual ao exemplo */
}

.thumb-img {
  object-fit: cover;
}

.thumb-more {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  backdrop-filter: brightness(0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  color: #fff;
  font-weight: bold;
}

.product-details {
  padding: 0 8px;
}

.product-title {
  line-height: 1.2;
  font-family: 'Lexend', sans-serif !important;
  font-weight: 300 !important;
  /* Light */
  font-size: 25px !important;
  line-height: 1 !important;
  /* equivalente a 100% */
  letter-spacing: 0 !important;
}

.price-line {
  display: flex;
  align-items: baseline;
  gap: 16px;
  margin: 8px 0 16px 0;
  flex-wrap: wrap;
}

.price-current {
  font-weight: 700;
}

.installments {
  font-weight: 600;
}

/* Blocos */
.section-title {
  font-family: "Poppins", sans-serif;
  font-weight: 700;
  font-size: 16px;
  margin-bottom: 10px;
  color: #111827;
}

.description-wrapper {
  width: 100%;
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

.description-text.collapsed {
  max-height: 70px;
  /* limite do preview */
}

.show-more-wrapper {
  display: flex;
  justify-content: center;
  width: 100%;
  margin-top: 16px;
}

/* Botão “VER MAIS” */
.btn-show-more {
  font-family: 'Poppins', sans-serif;
  font-weight: 600;
  color: #7E100B !important;
  border-color: #d1d5db !important;
  border-radius: 12px !important;
  min-height: 40px;
  width: 80%;
}

/* Hover opcional */
.btn-show-more:hover {
  background: #f5f5f5 !important;
}

/* Tamanhos */
.sizes-wrap {
  width: 100%;
  display: grid !important;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px !important;
}

.size-btn {
  width: 100% !important;
  min-width: 0 !important;
  padding: 0 !important;
  height: 40px !important;
  border-radius: 8px !important;
  font-size: 14px !important;
  font-weight: 600 !important;
  justify-content: center !important;
  /* porque v-btn ama jogar conteúdo pra tudo que é lado */
  align-items: center !important;
  text-align: center !important;
}

/* Ajuste de "span" wrapper */
.sizes-wrap>span {
  width: 100% !important;
}

/* Telas um pouco maiores */
@media (min-width: 480px) {
  .sizes-wrap {
    grid-template-columns: repeat(4, 1fr);
  }
}

/* Tablets */
@media (min-width: 768px) {
  .sizes-wrap {
    grid-template-columns: repeat(5, 1fr);
  }
}

/* Cores */
.color-name {
  font-weight: 600;
  margin-left: 4px;
}

.colors-wrap {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.color-swatch {
  width: 44px !important;
  height: 36px !important;
  min-width: 44px !important;
  border-radius: 6px !important;
  border: 1px solid rgba(0, 0, 0, .2) !important;
  box-shadow: none !important;
  padding: 0 !important;
}

/* Frete */
.frete-block {
  margin-top: 4px;
}

/* Descrição collapsible que você já tinha */
.description-box {
  max-height: 72px;
  overflow: hidden;
  transition: max-height 0.35s ease;
  background-color: #f9f9f9;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 10px;
}


.description-box.expanded {
  max-height: 600px;
  overflow-y: auto;
}

@media (min-width: 480px) {
  .sizes-wrap {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

/* tablets: 5 por linha (se couber) */
@media (min-width: 768px) {
  .sizes-wrap {
    grid-template-columns: repeat(5, minmax(0, 1fr));
  }
}

/* Lateral: thumbs 100x100 com radius 10 */
.thumbs-grid {
  display: grid;
  grid-auto-rows: 100px;
  /* altura de cada célula */
  gap: 12px;
  overflow-y: auto;
  padding-right: 4px;
}

.thumb-card {
  width: 100px;
  /* garante 100 */
  height: 100px;
  /* garante 100 */
  border-radius: 10px;
  /* radius 10 */
  overflow: hidden;
  border: 1px solid #eee;
  cursor: pointer;
  transition: transform .15s ease, box-shadow .15s ease, border-color .15s ease;
  background: #fff;
}

.thumb-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  /* cobre sem distorcer */
  border-radius: 10px;
  /* mantém borda arredondada */
}

/* Fixa a coluna lateral no desktop (continua igual) */
@media (min-width: 960px) {
  .aside-thumbs {
    position: sticky;
    top: 80px;
    align-self: flex-start;
    max-height: calc(100vh - 100px);
    overflow: hidden;
    flex: 0 0 120px;
    max-width: 120px;
    padding-right: 16px;
  }
}
</style>
