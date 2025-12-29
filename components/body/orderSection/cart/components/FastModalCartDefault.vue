<template>
  <v-dialog
    persistent
    v-model="fastModalCart"
    max-height="400px"
    max-width="600px"
    content-class="product-modal"
  >
    <v-card v-if="fastModalCart" class="product-card">
      <!-- Close Button -->
      <v-btn icon class="close-btn" @click="close">
        <v-icon>mdi-close</v-icon>
      </v-btn>

      <!-- Main Image with Navigation -->
      <div class="image-container">
        <v-btn icon class="nav-btn nav-btn--left" @click="previousImage">
          <v-icon>mdi-chevron-left</v-icon>
        </v-btn>

        <v-img :src="currentImage" height="350" contain class="main-image" />

        <v-btn icon class="nav-btn nav-btn--right" @click="nextImage">
          <v-icon>mdi-chevron-right</v-icon>
        </v-btn>
      </div>


      <v-card-text class="product-details">
        <!-- Thumbnails -->
        <div class="thumbnails">
          <v-img
            v-for="(thumb, i) in images"
            :key="i"
            :src="thumb"
            height="60"
            width="60"
            contain
            class="thumbnail"
            :class="{ active: currentImageIndex === i }"
            @click="setCurrentImage(i)"
          />
        </div>

        <h3 class="product-title mt-4">{{ itemCart && itemCart.name }}</h3>

        <div class="price-section mt-3">
          <div class="price-main">
            <span class="price-value">R$ {{ formatPrice(itemCart && itemCart.price) }}</span>
            <span class="price-label">À vista!</span>
          </div>
          <div
            class="price-installment"
            v-if="layout && layout.productPage && layout.productPage.priceAndBuy && layout.productPage.priceAndBuy.installments"
          >
            {{ layout.productPage.priceAndBuy.installments }}x de R$ {{ installmentValue }}
          </div>
        </div>

        <!-- Cores -->
        <div class="color-section mt-3" v-if="availablesCodeColors.length ">
          <div class="section-label">
            Cor: <span class="color-name">{{ safeSelectedColorName }}</span>
          </div>

          <div class="color-row">
          <span v-for="(item, index) in availablesCodeColors" :key="index">
            <v-btn
              tile
              v-if="item"
              @click="setSelectedFastColor(item)"
              :style="
                setColorBtnStyle(
                  layout.productPage.color.btnStyle,
                  item,
                  layout.productPage.color.selectedBtnStyle
                )
              "
              :class="layout.productPage.color.btnClass"
            ></v-btn>
            <!-- </span> -->
          </span>
          <p>{{ selectedColorName }}</p>
          </div>
        </div>

        <!-- Tamanhos -->
        <div class="size-section mt-4" v-if="(ordenateAvailablesSizes || []).length ">
          <div class="section-label">Tamanhos:</div>

          <div class="size-row">
            <span v-for="(item, index) in ordenateAvailablesSizes" :key="index">
            <v-btn
              tile
              v-if="item"
              :style="
                setSizeBtnStyle(
                  layout.productPage.size.btn.defaultStyle,
                  layout.productPage.size.btn.selectedStyle,
                  item,
                  !enabledSizes.includes(item),
                  layout.productPage.size.btn.disabledStyle
                )
              "
              @click="setSelectedFastSize(item)"
              :disabled="!enabledSizes.includes(item)"
            >
              {{ item }}
            </v-btn>
          </span>
          </div>
        </div>

        <!-- Quantidade -->
        <div class="quantity-section mt-4">
          <v-btn icon small outlined @click="decreaseQuantity">
            <v-icon small>mdi-minus</v-icon>
          </v-btn>
          <span class="quantity-value">{{ quantity }}</span>
          <v-btn icon small outlined @click="increaseQuantity">
            <v-icon small>mdi-plus</v-icon>
          </v-btn>
        </div>

        <v-btn block large dark color="black" class="add-to-cart-btn mt-4" @click="addToCart">
          Adicionar ao carrinho
        </v-btn>
      </v-card-text>
    </v-card>
  </v-dialog>
</template>

<script>
import { mapState, mapActions, mapGetters } from 'vuex';
import { s3Url, storeId } from '../../../../../Settings/global';

export default {
  name: 'ProductModal',
  props: {
    itemCart: { type: [Object,Array], default: () => ({}) }
  },
  data() {
    return {
      currentImageIndex: 0,
      images: [],
      quantity: 1 // quantidade local controlada pelos botões
    };
  },
  computed: {
    ...mapState('Layouts', ['layout', 'config']),
    ...mapState('BuyTogether', ['selectedColor', 'selectedSize', 'fastModalCart', 'choseProduct','cartIdPrducts']),
    ...mapGetters('BuyTogether', [
      'selectedColorName',
      'enabledSizes',
      'availablesCodeColors',
      'ordenateAvailablesSizes'
    ]),
    ...mapGetters('Cart', ['productsWithImgUrl']),
    currentImage() {
      return this.images[this.currentImageIndex] || '';
    },
    safeSelectedColorName() {
      try {
        return this.selectedColorName || '';
      } catch (e) {
        return '';
      }
    },
    installmentValue() {
      const priceUnit = Number((this.itemCart && this.itemCart.price) || 0);
      const parts = Number(
        (this.layout &&
          this.layout.productPage &&
          this.layout.productPage.priceAndBuy &&
          this.layout.productPage.priceAndBuy.installments) ||
          1
      );
      const v = parts ? (priceUnit * this.quantity) / parts : priceUnit * this.quantity;
      return v.toLocaleString('pt-BR', { maximumFractionDigits: 2, minimumFractionDigits: 2 });
    },
    lineTotalPrice() {
      const n = Number((this.itemCart && this.itemCart.price) || 0);
      return n * this.quantity;
    }
  },
  watch: {
    itemCart: {
      immediate: true,
      handler(newItem) {
        if (newItem && Array.isArray(newItem.product_image) && newItem.product_image.length) {
          this.images = newItem.product_image.map(img => s3Url + img.img_name + '300.jpg');
          this.currentImageIndex = 0;
        } else {
          this.images = [];
          this.currentImageIndex = 0;
        }
        // zera quantidade ao trocar de item
        this.quantity = 1;
      }
    },
    fastModalCart(newVal) {
      if (newVal) {
        this.currentImageIndex = 0;
        this.quantity = 1;
        const first = (this.ordenateAvailablesSizes || [])[0] || null;
        if (first) this.setSelectedFastSize(first);
      }
    }
  },
  methods: {
    ...mapActions('BuyTogether', [
      'setGridIdAndAddItemInFastCart',
      'setSelectedFastColor',
      'setSelectedFastSize',
      'setSelectedImg',
      'closeFastModal',
      'getByCart'
    ]),
    formatPrice(val) {
      const n = Number(val || 0);
      return n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    },
    setCurrentImage(index) {
      this.currentImageIndex = index;
    },
    setColorBtnStyle(style, bgColor, selectedBtnStyle) {
      if (bgColor == this.selectedColor) {
        return { ...selectedBtnStyle, background: bgColor };
      } else {
        return { ...style, background: bgColor };
      }
    },
    setSizeBtnStyle(defaultStyle, selectedStyle, size, disabled, disabledStyle) {
      if (disabled) return disabledStyle;
      return size == this.selectedSize ? selectedStyle : defaultStyle;
    },
    previousImage() {
      const len = this.images.length || 1;
      this.currentImageIndex = (this.currentImageIndex - 1 + len) % len;
    },
    getProductIds() {
      return (this.productsWithImgUrl || []).map((product) => product.id);
    },
    getElementsRelational() {
      const companyId = Number(storeId);
      const productIds = Array.isArray(this.getProductIds())
        ? this.getProductIds().map(Number).filter(Boolean)
        : [];

      if (productIds.length > 0) {
        this.getByCart({
          company_id: companyId,
          product_ids: productIds,
          limit: 16,
        });
      }
    },
    nextImage() {
      const len = this.images.length || 1;
      this.currentImageIndex = (this.currentImageIndex + 1) % len;
    },
    decreaseQuantity() {
      if (this.quantity > 1) this.quantity = this.quantity - 1;
      // NÃO mutar Vuex aqui. Deixe o addToCart mandar a quantidade correta.
    },
    increaseQuantity() {
      this.quantity = this.quantity + 1;
      // NÃO faça this.choseProduct += this.quantity. Isso é mutação indevida do store.
    },
    close() {
      this.closeFastModal();
    },
    async addToCart() {
      const companyId = Number(storeId);

      // 1) adiciona no carrinho COM QUANTIDADE
      // Ajuste "amount" -> "quantity" se sua action usar outro nome
      await this.setGridIdAndAddItemInFastCart(
       this.quantity,
        // caso sua action precise de mais contexto, envie também:
        // color: this.selectedColor,
        // size: this.selectedSize,
        // productId: this.itemCart?.id
      );

      // 2) garante reatividade
      await this.$nextTick();

      // 3) busca relacionados com ids ATUAIS
      const productIds = Array.isArray(this.productsWithImgUrl)
        ? this.productsWithImgUrl.map(p => Number(p.id)).filter(Boolean)
        : [];

      if (productIds.length > 0) {
        await this.getByCart({
          company_id: companyId,
          product_ids: productIds,
          limit: 16
        });
      }

      // 4) fecha o modal
      this.close();
    }
  }
};
</script>


<style scoped>
.product-card {
  position: relative;
  border-radius: 16px;
  overflow: hidden;
}

.close-btn {
  position: absolute;
  top: 8px;
  right: 8px;
  z-index: 5;
  background: rgba(255, 255, 255, 0.9);
}

.image-container {
  position: relative;
  height: 350px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fafafa;
  overflow: hidden;
}

.main-image >>> img {
  object-fit: contain !important;
}

.nav-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 4;
  background: rgba(255, 255, 255, 0.9);
}
.nav-btn--left { left: 8px; }
.nav-btn--right { right: 8px; }

.product-details {
  padding: 16px;
}

.thumbnails {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: 12px;
}

.thumbnail {
  border-radius: 8px;
  cursor: pointer;
  transition: transform .15s ease, box-shadow .15s ease;
  box-shadow: 0 0 0 2px transparent;
}
.thumbnail.active {
  box-shadow: 0 0 0 2px #000;
  transform: scale(1.02);
}

.product-title {
  font-weight: 600;
  line-height: 1.2;
}

.price-section {
  display: grid;
  grid-template-columns: 1fr;
  gap: 6px;
}
.price-main {
  display: flex;
  align-items: baseline;
  gap: 10px;
}
.price-value {
  font-size: 20px;
  font-weight: 700;
}
.price-label {
  font-size: 12px;
  color: #666;
}
.price-installment {
  font-size: 14px;
  color: #333;
}

/* Cores e tamanhos em linha */
.color-row,
.size-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

/* Cores */
.color-chip {
  width: 28px;
  height: 28px;
  min-width: 28px;
  border-radius: 9999px;
  border: 1px solid rgba(0,0,0,.15);
  box-shadow: none;
  padding: 0;
}
.color-chip.is-selected {
  box-shadow: 0 0 0 2px #000 inset;
  border-color: #000;
}

/* Tamanhos */
.size-chip {
  min-width: 40px;
  border-radius: 8px;
  background: #f4f4f4;
  color: #222;
  font-weight: 600;
  text-transform: none;
}
.size-chip.is-selected {
  background: #000;
  color: #fff;
}
.size-chip.is-disabled {
  background: #e9e9e9;
  color: #9a9a9a;
}

/* Seções */
.size-section, .color-section {
  display: grid;
  gap: 8px;
}
.section-label {
  font-weight: 600;
  font-size: 14px;
}

.quantity-section {
  display: flex;
  align-items: center;
  gap: 10px;
}
.quantity-value {
  min-width: 28px;
  text-align: center;
  font-weight: 600;
}

.add-to-cart-btn {
  border-radius: 10px;
}
</style>
