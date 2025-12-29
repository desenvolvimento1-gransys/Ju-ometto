<template>
  <v-dialog persistent v-model="modal" max-width="1000px" transition="dialog-bottom-transition"
    content-class="product-modal-dialog">
    <v-card v-if="modal && !load" class="product-modal-card">


      <!-- Close Button -->
      <v-btn icon absolute top right @click="openModalFast(false)" class="close-btn">
        <v-icon>mdi-close</v-icon>
      </v-btn>

      <v-container fluid class="pa-0 product-container-wrap">

        <v-row class="product-layout-column">

          <!-- IMAGE SECTION -->
          <v-col cols="5" class="image-section py-0">
            <div class="image-wrapper">

              <!-- Main Image -->
              <v-img v-if="selectedUrlImg.highQuality" :src="selectedUrlImg.highQuality"
                :lazy-src="selectedUrlImg.lowQuality" :aspect-ratio="0.75" alt="Imagem do produto"
                class="main-image"></v-img>

              <!-- Thumbs -->
              <div class="thumbs-container">
                <div class="thumbs-scroll">
                  <div v-for="(item, index) in computedThumbs" :key="index"
                    :class="['thumb-item', { active: selectedImg === item.name }]" @click="handleThumbClick(item)">
                    <v-img :src="item.url300px" height="60" width="60" class="thumb-img" />
                    <div v-if="item.more" class="thumb-more">+{{ item.more }}</div>
                  </div>
                </div>
              </div>

              <!-- Arrows -->
              <v-btn icon class="nav-btn nav-btn-left" @click="prevImage">
                <v-icon>mdi-chevron-left</v-icon>
              </v-btn>
              <v-btn icon class="nav-btn nav-btn-right" @click="nextImage">
                <v-icon>mdi-chevron-right</v-icon>
              </v-btn>

            </div>
          </v-col>

          <!-- DETAILS SECTION -->
          <v-col cols="7" class="details-section">

            <v-row class="details-wrapper">

              <!-- TITLE -->
              <v-col cols="12">
                <h1 class="product-title">{{ product.name }}</h1>
              </v-col>

              <!-- PRICE -->
              <v-col cols="12" class="price-section">
                <v-row>
                  <v-col cols="6">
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
                      <span class="price-label">À vista!</span>
                    </div>
                  </v-col>

                  <v-col cols="6" v-if="layout.productPage.mobile.priceAndBuy.installments">
                    <div class="installments" :style="layout.productPage.mobile.priceAndBuy.installmentStyle">
                      {{ maximumInstallment }}x de R${{ minimumValue }} sem juros!
                    </div>
                  </v-col>
                </v-row>
              </v-col>

              <!-- SIZES -->
              <v-col cols="6" v-if="shouldShowSizes">
                <div class="section">
                  <div class="section-title">Tamanhos:</div>
                  <div class="sizes-wrap">
                    <v-btn v-for="(item, index) in ordenateAvailablesSizes" :key="index" tile max-width="40px"
                      class="size-btn" :style="setSizeBtnStyle(
                        layout.productPage.mobile.size.btn.defaultStyle,
                        layout.productPage.mobile.size.btn.selectedStyle,
                        item,
                        !enabledSizes.includes(item),
                        layout.productPage.mobile.size.btn.disabledStyle
                      )" @click="setSelectedSize(item)" :disabled="!enabledSizes.includes(item)">
                      {{ item }}
                    </v-btn>
                  </div>
                </div>
              </v-col>

              <!-- COLORS -->
              <v-col cols="6" v-if="shouldShowColors">
                <div class="section">
                  <div class="section-title">
                    Cor: <span class="color-name">{{ selectedColorName }}</span>
                  </div>

                  <div class="colors-wrap">
                    <v-btn v-for="(item, index) in availablesCodeColors" :key="index" tile max-width="40px"
                      class="color-swatch" @click="setSelectedColor(item)" :style="setColorBtnStyle(
                        layout.productPage.mobile.color.btnStyle,
                        item,
                        layout.productPage.mobile.color.selectedBtnStyle
                      )" :class="layout.productPage.mobile.color.btnClass" />
                  </div>
                </div>
              </v-col>
              <v-col cols="12" class="px-0" no-gutters>
                <div :style="layout.productPage.description.mainStyle">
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
              </v-col>
            </v-row>

            <!-- BOTTOM BUY SECTION -->
            <v-row class="buy-section-sticky">
              <!-- Buy -->
              <v-col cols="12" class="buy-col">
                <v-btn block height="48px" class="btn-buy" @click="setGridIdAndAddItemInCart() && openModalFast(false)"
                  :disabled="product.balance < 1">
                  Adicionar ao carrinho
                </v-btn>
              </v-col>


            </v-row>

          </v-col>

        </v-row>

      </v-container>

    </v-card>
  </v-dialog>
</template>


<script>
import { mapState, mapActions, mapGetters } from "vuex";

export default {
  name: "ProductModalDesk",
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
      installmentArray: null,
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
.product-modal-dialog {
  max-width: 500px !important;
}

.product-modal-card {
  background: #fff !important;
  border-radius: 12px !important;
  max-height: 120vh !important;
  overflow-y: auto !important;
}

.product-container-wrap {
  background: #fff;
  padding-bottom: 120px;
}


/* CLOSE BUTTON */
.close-btn {
  z-index: 10 !important;
  background: white !important;
  border-radius: 50%;
  width: 40px !important;
  height: 40px !important;
  margin: 16px !important;
}

/* IMAGE SECTION */
.image-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
}

.image-wrapper {
  position: relative;
  width: 100%;
  display: flex;
  justify-content: center;
}

.main-image {
  width: 100%;
  object-fit: cover;
  max-height: 100%;
}

/* ARROWS */
.nav-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(255, 255, 255, 0.432) !important;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1) !important;
  z-index: 5;
}

.nav-btn-left {
  left: 10px;
}

.nav-btn-right {
  right: 10px;
}

/* THUMBS */
.thumbs-container {
  position: absolute;
  bottom: 12px;
  left: 50%;
  transform: translateX(-50%);
  padding: 8px 10px;
  background: #fff;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
  max-width: 320px;
  z-index: 5;
}

.thumbs-scroll {
  display: flex;
  gap: 10px;
  overflow-x: auto;
  scroll-behavior: smooth;
}

.thumb-item {
  position: relative;
  width: 60px;
  height: 60px;
  border-radius: 8px;
  border: 2px solid transparent;
  overflow: hidden;
  cursor: pointer;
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

.description-text {
  font-family: 'Poppins', sans-serif;
  font-size: 15px;
  color: #4b5563;
  line-height: 1.5;
  max-height: none;
  overflow: hidden;
  transition: max-height .3s ease;
}

.thumb-item.active {
  border-color: #a40000;
}

.thumb-more {
  position: absolute;
  inset: 0;
  backdrop-filter: brightness(0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
}

/* DETAILS SECTION */
.details-section {
  padding: 20px;
}

.product-title {
  font-family: "Lexend", sans-serif;
  font-size: 20px;
  font-weight: 300;
  margin-bottom: 16px;
}

/* PRICE */
.price-section {
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 1px solid #eee;
}

.price-current {
  font-size: 18px;
  font-weight: 700;
}

.price-label {
  font-size: 14px;
  color: #666;
}

/* SECTIONS */
.section {
  margin-bottom: 18px;
}

.section-title {
  font-weight: 700;
  font-size: 14px;
  margin-bottom: 10px;
}

/* SIZES */
.sizes-wrap {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2px;
}

.size-btn {
  height: 38px !important;
  border-radius: 6px !important;
  font-size: 13px !important;
}

/* COLORS */
.colors-wrap {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.color-swatch {
  width: 34px !important;
  height: 32px !important;
  border-radius: 6px !important;
}

/* BUY SECTION */
.buy-section-sticky {
  background: white;
  padding: 12px 16px 16px;
  box-shadow: 0 -2px 12px rgba(0, 0, 0, 0.08);
  border-radius: 12px 12px 0 0;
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

.btn-buy {
  background: #000 !important;
  color: white !important;
  border-radius: 6px !important;
  font-weight: 600 !important;
}

/* MOBILE */
@media (max-width: 600px) {
  .product-modal-card {
    border-radius: 0 !important;
    max-height: 100vh !important;
  }

  .thumbs-container {
    bottom: 8px;
    max-width: 240px;
  }

  .nav-btn-left {
    left: 5px;
  }

  .nav-btn-right {
    right: 5px;
  }

  .buy-section-sticky {
    border-radius: 0 !important;
  }
}
</style>
