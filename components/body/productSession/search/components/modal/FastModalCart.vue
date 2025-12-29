<template>
  <div v-if="modal && !load" class="custom-modal-overlay" @click.self="modal = false">
    <div class="custom-modal">

      <!-- Close Button -->
      <v-btn
        icon
        absolute
        top
        right
        @click="openModalFast(false)"
        class="close-btn"
      >
        <v-icon color="black">mdi-close</v-icon>
      </v-btn>

      <v-container fluid class="pa-0 product-container-wrap">
        <div class="product-layout-column">

          <!-- Image Section -->
          <div class="image-section">
            <div class="image-wrapper">

              <!-- Main Image -->
              <v-img
                v-if="selectedUrlImg.highQuality"
                :src="selectedUrlImg.highQuality"
                :lazy-src="selectedUrlImg.lowQuality"
                :aspect-ratio="0.75"
                alt="Imagem do produto"
                class="main-image"
              >

                <!-- Thumbnails Row -->
                <div class="thumbs-container">
                  <div class="thumbs-scroll">
                    <div
                      v-for="(item, index) in computedThumbs"
                      :key="index"
                      :class="['thumb-item', { active: selectedImg === item.name }]"
                      @click="handleThumbClick(item)"
                    >
                      <v-img
                        :src="item.url300px"
                        height="60"
                        width="60"
                        class="thumb-img"
                      />
                      <div v-if="item.more" class="thumb-more">
                        +{{ item.more }}
                      </div>
                    </div>
                  </div>
                </div>

              </v-img>

              <!-- Navigation arrows positioned on sides -->
              <v-btn icon fab class="nav-btn nav-btn-left" @click="prevImage">
                <v-icon color="black">mdi-chevron-left</v-icon>
              </v-btn>

              <v-btn icon fab class="nav-btn nav-btn-right" @click="nextImage">
                <v-icon color="black">mdi-chevron-right</v-icon>
              </v-btn>

            </div>
          </div>

          <!-- Details Section -->
          <div class="details-section">
            <v-row class="details-wrapper">

              <v-row cols="12">
                <!-- Product Title -->
                <v-col>
                  <h1 class="product-title">{{ product.name }}</h1>
                </v-col>

                <!-- Price Section -->
                <v-row class="price-section mx-3">
                  <v-col cols="6" class="pt-0">
                    <div class="price-row">
                      <span class="price-current">
                        R$
                        {{
                          parseFloat(product.price).toLocaleString("pt-BR", {
                            maximumFractionDigits: 2,
                            minimumFractionDigits: 2
                          })
                        }}
                      </span>
                      <span class="price-label">A vista!</span>
                    </div>
                     <!-- Sizes Section -->
                    <v-col cols="6" class="px-0 pt-0" v-if="shouldShowSizes">
                      <div class="section">
                        <div class="section-title">Tamanhos:</div>

                        <div
  :class="ordenateAvailablesSizes.length > 3 ? 'sizes-carousel' : 'sizes-wrap'"
>
                          <span
                            v-for="(item, index) in ordenateAvailablesSizes"
                            :key="index"
                          >
                            <v-btn
                              tile
                              max-width="40px"
                              class="size-btn"
                              :style="
                                setSizeBtnStyle(
                                  layout.productPage.mobile.size.btn.defaultStyle,
                                  layout.productPage.mobile.size.btn.selectedStyle,
                                  item,
                                  !enabledSizes.includes(item),
                                  layout.productPage.mobile.size.btn.disabledStyle
                                )
                              "
                              @click="setSelectedSize(item)"
                              :disabled="!enabledSizes.includes(item)"
                            >
                              {{ item }}
                            </v-btn>
                          </span>
                        </div>
                      </div>
                    </v-col>              
                  </v-col>

                  <v-col cols="6" class="pt-0">
                    <div
                      v-if="layout.productPage.mobile.priceAndBuy.installments"
                      class="installments"
                      :style="layout.productPage.mobile.priceAndBuy.installmentStyle"
                    >
                      {{ maximumInstallment }}x de R${{ minimumValue }} Sem juros!
                    </div>
                    <!-- Colors Section -->
                    <v-col cols="12" class="pa-0" v-if="shouldShowColors">
                      <div class="section">
                        <div class="section-title pt-2">
                          Cor:
                          <span class="color-name">{{ selectedColorName }}</span>
                        </div>

                       <div
                          :class="availablesCodeColors.length > 3 ? 'colors-carousel' : 'colors-wrap'"
                        >
                          <v-btn
                            v-for="(item, index) in availablesCodeColors"
                            :key="index"
                            tile
                            max-width="40px"
                            class="color-swatch"
                            @click="setSelectedColor(item)"
                            :style="
                              setColorBtnStyle(
                                layout.productPage.mobile.color.btnStyle,
                                item,
                                layout.productPage.mobile.color.selectedBtnStyle
                              )
                            "
                            :class="layout.productPage.mobile.color.btnClass"
                          />
                        </div>
                      </div>
                    </v-col>
                  </v-col>
                    <!-- <v-col cols="12" class="px-0" no-gutters>
                <div :style="layout.productPage.description.mainStyle" class="mt-0">
                  <div class="description-box" @click="toggleExpand" :class="{ expanded: isExpanded }">
                    <p class="d-flex align-center" :style="layout.productPage.description.titleStyle">
                      <v-icon color="black">
                        mdi-list-box-outline
                      </v-icon>
                      Descrição:
                      <span class="chevron-icon mdi" :class="isExpanded ? 'mdi-chevron-up' : 'mdi-chevron-down'"></span>
                    </p>

                    <p class="description-text">
                      {{ product.description }}
                    </p>
                  </div>
                </div>
              </v-col> -->
                </v-row>

              </v-row>

             

            </v-row>
          </div>

        </div>
        <v-row class="px-4 pb-1" style="border-top: 0.5px solid black; z-index: 99999;">
        <!-- Quantity Control -->
        <v-col cols="4" class="quantity-col">
          <div class="quantity-control">
            <button class="qty-btn" @click="quantity > 1 && quantity--">−</button>
            <span class="qty-value">{{ quantity }}</span>
            <button class="qty-btn" @click="quantity++">+</button>
          </div>
        </v-col>
      
              

        <!-- Add to Cart Button -->
        <v-col cols="8" class="buy-col">
          <v-btn
            block
            height="48px"
            class="btn-buy"
            @click="setGridIdAndAddItemInCart()"
            :disabled="product.balance < 1"
          >
            Adicionar ao carrinho
          </v-btn>
        </v-col>
      </v-row>
      </v-container>

      <!-- Bottom sticky buy section -->
      
    </div>
  </div>
</template>



<script>
import { mapState, mapActions, mapGetters } from "vuex";

export default {
  name: "ProductModal",
  props: {
    itemCart: { type: [Object, Array], default: () => ({}) },
    modal: { type: Boolean },
  },
  data() {
    return {
      maximumInstallment: "",
      minimumValue: "",
      isExpanded: false,
      quantity: 1,
      currentImageIndex: 0,
      maxThumbs: 4,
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

      if (this.showAllThumbs || total <= this.maxThumbs) {
        return imgs;
      }

      const visible = imgs.slice(0, this.maxThumbs);
      const hiddenCount = total - this.maxThumbs;

      if (hiddenCount <= 0) {
        return visible;
      }

      const last = visible[visible.length - 1];
      return [
        ...visible.slice(0, visible.length - 1),
        {
          ...last,
          more: hiddenCount,
        },
      ];
    },

    shouldShowSizes() {
      return (
        this.ordenateAvailablesSizes[0] &&
        (this.config.product.showSizeIfOnlyOne || this.ordenateAvailablesSizes.length > 1) &&
        this.product.balance > 0 &&
        !(
          this.ordenateAvailablesSizes.length === 1 &&
          this.ordenateAvailablesSizes[0] === "N/A" &&
          !this.config.product.showSizeIfNA
        )
      );
    },

    shouldShowColors() {
      return (
        this.availablesCodeColors[0] &&
        (this.config.product.showColorIfOnlyOne || this.availablesCodeColors.length > 1) &&
        this.product.balance > 0 &&
        !(
          this.availablesCodeColors.length === 1 &&
          this.selectedColorName === "N/A" &&
          !this.config.product.showColorIfNA
        )
      );
    },
  },

  methods: {
    ...mapActions("Product", [
      "setSelectedImg",
      "setSelectedColor",
      "setSelectedSize",
      "setGridIdAndAddItemInCart",
      "openModalFast"
    ]),

    handleThumbClick(item) {
      if (item.more) {
        this.showAllThumbs = true;
        return;
      }
      this.setSelectedImg(item.name);
    },

    prevImage() {
      if (this.currentImageIndex > 0) {
        this.currentImageIndex--;
        if (this.availablesImgs[this.currentImageIndex]) {
          this.setSelectedImg(this.availablesImgs[this.currentImageIndex].name);
        }
      }
    },

    nextImage() {
      if (this.currentImageIndex < this.availablesImgs.length - 1) {
        this.currentImageIndex++;
        if (this.availablesImgs[this.currentImageIndex]) {
          this.setSelectedImg(this.availablesImgs[this.currentImageIndex].name);
        }
      }
    },

    toggleExpand() {
      this.isExpanded = !this.isExpanded;
    },

    setColorBtnStyle(style, bgColor, selectedBtnStyle) {
      if (bgColor === this.selectedColor) {
        return {
          ...selectedBtnStyle,
          background: bgColor,
        };
      }
      return {
        ...style,
        background: bgColor,
      };
    },

    setSizeBtnStyle(defaultStyle, selectedStyle, size, disabled, disabledStyle) {
      if (disabled) {
        return disabledStyle;
      }
      if (size === this.selectedSize) {
        return selectedStyle;
      }
      return defaultStyle;
    },
  },

  watch: {
  product: {
    deep: true,
    immediate: true,
    handler() {
      const installmentArray = this.installmentResult?.();

      if (Array.isArray(installmentArray)) {
        this.maximumInstallment = installmentArray[0];
        this.minimumValue = installmentArray[1];
      }
    }
  }
}
};
</script>

<style scoped>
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

.description-text {
  font-family: 'Poppins', sans-serif;
  font-size: 15px;
  color: #4b5563;
  line-height: 1.5;
  max-height: none;
  overflow: hidden;
  transition: max-height .3s ease;
}
.sizes-carousel {
  display: flex !important;
  gap: 6px;
  width: 160px;
  overflow-x: auto;
  padding-bottom: 6px;
  scroll-snap-type: x mandatory;
}
.sizes-carousel .size-btn {
  flex: 0 0 60px !important; /* largura fixa */
  scroll-snap-align: center;
}

/* === CARROSSEL DE CORES === */
.colors-carousel {
  display: flex !important;
  gap: 10px;
  overflow-x: auto;
  padding-bottom: 6px;
  scroll-snap-type: x mandatory;
}
.colors-carousel .color-swatch {
  flex: 0 0 40px !important; /* largura fixa */
  scroll-snap-align: center;
}

.custom-modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  justify-content: center;
  align-items: flex-end;
  z-index: 9999;
}

.custom-modal {
  background: #fff;
  width: 100%;
  max-width: 600px;
  max-height: 95vh;
  border-radius: 16px 16px 0 0;
  overflow-y: auto;
  position: relative;
  z-index: 9999;
}

/* Close button */
.close-btn {
  position: absolute;
  top: 15px;
  right: 15px;
  background: white;
  border: none;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  font-size: 22px;
  cursor: pointer;
  z-index: 10;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12);
}


.product-modal-dialog {
  position: fixed !important;
  bottom: 0 !important;
  left: 0;
  right: 0;
  margin: 0 !important;

  width: 100% !important;
  max-width: 600px !important;
  /* se quiser limitar no desktop */

  display: flex !important;
  align-items: flex-end !important;

  pointer-events: none;
  /* evita bloqueio do fundo */
}

.product-modal-card {
  pointer-events: all;
  width: 100%;
  border-radius: 16px 16px 0 0 !important;
  max-height: 90vh !important;
  overflow-y: auto !important;
}

.product-container-wrap {
  background: #ffffff;
  overflow-x: hidden;
  padding-bottom: 120px;
}

.product-layout-column {
  display: flex;
  flex-direction: column;
  width: 100%;
}

.close-btn {
  z-index: 10 !important;
  background: white !important;
  border-radius: 50%;
  width: 40px !important;
  height: 40px !important;
  margin: 16px !important;
  top: 0 !important;
  right: 0 !important;
}

/* Image Section */
.image-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  padding: 0 !important;
  width: 100%;
}

.image-wrapper {
  position: relative;
  width: 100%;
  max-width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.main-image {
  width: 100%;
  max-width: 100%;
  border-radius: 0 0 15px 15px;
  max-height: 400px;
  object-fit: cover;
}

/* Navigation Arrows */
.nav-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(255, 255, 255, 0.9) !important;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1) !important;
  z-index: 5;
  width: 40px !important;
  height: 40px !important;
}

.nav-btn-left {
  left: -50px;
}

.nav-btn-right {
  right: -50px;
}

/* Thumbnails */
.thumbs-container {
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
  gap: 10px;
  overflow-x: auto;

  justify-content: center;
  scroll-behavior: smooth;
}

.thumb-item {
  position: relative;
  flex: 0 0 60px;
  width: 60px;
  height: 60px;
  border-radius: 8px;
  border: 2px solid transparent;
  overflow: hidden;
  cursor: pointer;
  transition: border-color 0.2s;
}

.thumb-item.active {
  border-color: #a40000;
}

.thumb-img {
  width: 100%;
  height: 100%;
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
  font-weight: bold;
  color: #fff;
}

/* Details Section */
.details-section {
  padding: 20px;
  overflow-y: auto;
  max-height: calc(90vh - 450px);
  width: 100%;
}

.details-wrapper {
  max-width: 100%;
}

.product-title {
  font-family: "Lexend", sans-serif;
  font-size: 20px;
  font-weight: 300;
  line-height: 1.3;
  margin: 0 0 16px 0;
  color: #1a1a1a;
}

/* Price Section */
.price-section {
  margin-bottom: 0px;
  padding-bottom: 0px;
  border-bottom: 1px solid #e5e7eb;
}

.price-row {
  display: flex;
  align-items: baseline;
  gap: 12px;
  margin-bottom: 8px;
}

.price-current {
  font-size: 18px;
  font-weight: 700;
  color: #1a1a1a;
}

.price-label {
  font-family: "Lexend", sans-serif;
  font-size: 14px;
  font-weight: 400;
  color: #666;
}

.installments {
  font-weight: 600;
  font-size: 13px;
  color: #666;
}

/* Sections */
.section {
  margin-bottom: 18px;
}

.section-title {
  font-family: "Poppins", sans-serif;
  font-weight: 700;
  font-size: 14px;
  margin-bottom: 10px;
  color: #1a1a1a;
}

/* Sizes */
.sizes-wrap {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 4px;
}

.size-btn {
  width: 100% !important;
  min-width: 0 !important;
  height: 38px !important;
  border-radius: 6px !important;
  font-size: 13px !important;
  font-weight: 600 !important;
  padding: 0 !important;
}

/* Colors */
.colors-wrap {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.color-swatch {
  width: 34px !important;
  height: 32px !important;
  min-width: 40px !important;
  border-radius: 6px !important;
  border: 2px solid #ddd !important;
  padding: 0 !important;
}

.color-name {
  font-weight: 600;
  margin-left: 4px;
  font-size: 14px;
}

/* Description */
.description-wrapper {
  width: 100%;
}

.description-text {
  font-family: "Poppins", sans-serif;
  font-size: 13px;
  color: #4b5563;
  line-height: 1.5;
  margin: 0 0 10px 0;
  transition: max-height 0.3s ease;
}

.description-text.collapsed {
  max-height: 65px;
  overflow: hidden;
}

.show-more-wrapper {
  display: flex;
  justify-content: center;
  width: 100%;
}

.btn-show-more {
  color: #a40000 !important;
  border-color: #d1d5db !important;
  border-radius: 6px !important;
  font-weight: 600 !important;
  font-size: 11px !important;
  width: 100%;
}

.btn-show-more:hover {
  background: #f5f5f5 !important;
}

/* Sticky Buy Section */
.buy-section-sticky {
  bottom: 0;
  transform: translateX(-50%);
  background: white;
  padding: 12px 20px 16px;
  box-shadow: 0 -2px 12px rgba(0, 0, 0, 0.08);
  z-index: 101;
  max-width: 500px;
  width: calc(100% - 40px);
  border-radius: 12px 12px 0 0;
}

.buy-wrapper {
  max-width: 100%;
  gap: 10px;
  align-items: center;
}

.quantity-col {
  display: flex;
  flex: 0 0 auto;
}

.quantity-control {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border: 1px solid #ddd;
  border-radius: 6px;
  padding: 8px 12px;
  background: #fff;
  gap: 8px;
}

.qty-btn {
  background: transparent;
  border: none;
  font-size: 18px;
  font-weight: 600;
  cursor: pointer;
  color: #333;
  padding: 0;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.qty-value {
  font-weight: 600;
  font-size: 14px;
  min-width: 20px;
  text-align: center;
}

.buy-col {
  display: flex;
  flex: 1;
}

.btn-buy {
  background: #000 !important;
  color: white !important;
  font-weight: 600 !important;
  border-radius: 6px !important;
  font-size: 12px !important;
  height: 48px !important;
  width: 100%;
}

/* Responsive Design */
@media (max-width: 600px) {
  .product-modal-dialog {
    max-width: 100% !important;
    margin: 0 !important;
  }

  .product-modal-card {
    border-radius: 0 !important;
    max-height: 100vh !important;
  }

  .image-section {
    padding: 20px 16px 16px;
  }

  .details-section {
    padding: 16px;
  }

  .product-title {
    font-size: 18px;
  }

  .price-current {
    font-size: 16px;
  }

  .nav-btn-left,
  .nav-btn-right {
    width: 36px !important;
    height: 36px !important;
  }

  .nav-btn-left {
    left: 5px;
  }

  .nav-btn-right {
    right: 5px;
  }

  .buy-section-sticky {
    border-radius: 0 !important;
    width: 100% !important;
    max-width: 100% !important;
    left: 0 !important;
    transform: none !important;
    padding: 10px 16px 16px;
  }
}

@media (min-width: 601px) {
  .product-modal-card {
    border-radius: 12px !important;
  }

  .buy-section-sticky {
    border-radius: 0 0 12px 12px;
  }

  .nav-btn {
    display: flex;
  }

  .nav-btn-left {
    left: -55px;
  }

  .nav-btn-right {
    right: -55px;
  }
}
</style>
