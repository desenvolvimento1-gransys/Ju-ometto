<template>
  <v-col
    cols="12"
     v-if="localItems && localItems.length > 0"
    :style="layout.cart.cartScreen.resume.freight.col.style"
    class="buy-together-col pt-0"
  >
    <div class="section-header animate-fade-in">
        <h2 class="section-title">Combine o look e arrase✨</h2>
      </div>
    <div class="buy-together-section">


      <div class="carousel-container">
        <!-- Prev -->
        <button
          v-if="localItems.length > carousel.itemsPerPage"
          class="carousel-nav-btn carousel-nav-prev"
          @click="prevSlide"
          :disabled="carousel.currentIndex === 0"
          aria-label="Anterior"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
        </button>

        <!-- Carrossel -->
        <div
          class="carousel-wrapper"
          @touchstart="handleTouchStart"
          @touchmove="handleTouchMove"
          @touchend="handleTouchEnd"
        >
          <div
            class="carousel-track"
            :style="{
              transform: `translateX(-${
                carousel.currentIndex * (100 / carousel.itemsPerPage)
              }%)`,
              transition: carousel.isDragging
                ? 'none'
                : 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
            }"
          >
            <div
              v-for="(prod, idx) in localItems"
              :key="prod.id"
              class="carousel-item animate-slide-up "
              :style="{
                width: `${100 / carousel.itemsPerPage}%`,
                minWidth: `${100 / carousel.itemsPerPage}%`,
                animationDelay: `${idx * 0.08}s`,
              }"
            >
              <!-- Card -->
              <div
                :class="[
                  'product-card pl-md-2',
                  { 'tall-card': !isMobile && hoveredId === prod.id && hasManyOptions },
                ]"
                @mouseenter="!isMobile && onHoverItem(prod)"
                @mouseleave="!isMobile && onLeaveItem()"
                @click="isMobile && openModal(prod)"
              >
                <!-- Imagem + selo + mini thumbs -->
                <div class="product-image-container">
                  <img
                    :src="
                      productImageAt(prod, imageCarousel[prod.id] || 0) || prod.imgUrlB
                    "
                    sizes="(max-width: 600px) 50vw, 25vw"
                    :alt="prod.name"
                    class="product-image"
                    loading="lazy"
                    @error="onImgError($event)"
                  />

                  <div
                    v-if="prod.total_balance < 1"
                    class="out-of-stock-badge animate-bounce-in"
                  >
                    Indisponível
                  </div>

                  <!-- Botão de pré-visualização -->
                  <div v-if="!isMobile" class="eye-preview-wrap">
                    <button
                      type="button"
                      @click.stop="saveScrollAndPush(prod)"
                      class="eye-btn"
                      aria-label="Pré-visualizar produto"
                    >
                      <svg
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    </button>
                  </div>

                  <!-- Miniaturas -->
                  <div
                    v-if="getVisibleImages(prod).length > 1"
                    class="thumbs-strip"
                    :style="
                      !isMobile && hoveredId === prod.id ? 'bottom: 54px' : 'bottom: 14px'
                    "
                  >
                    <button
                      v-for="(thumb, tIdx) in getVisibleImages(prod)"
                      :key="tIdx"
                      type="button"
                      class="thumb-btn"
                      :class="{ 'is-active': (imageCarousel[prod.id] || 0) === tIdx }"
                      @mouseenter="!isMobile && goToImage(prod, tIdx)"
                      @click.stop="goToImage(prod, tIdx)"
                      aria-label="Selecionar imagem"
                    >
                      <img
                        :src="thumb + '?q=60'"
                        :alt="`${prod.name} miniatura ${tIdx + 1}`"
                        loading="lazy"
                        @error="onImgError($event, true)"
                      />
                    </button>
                  </div>
                </div>

                <!-- Info -->
                <div class="product-info">
                  <h3 class="product-title">{{ prod.name }}</h3>

                  <!-- Preços -->
                  <div class="product-pricing">
                    <div v-if="hasActivePromotion(prod)" class="price-group">
                      <span class="price-current">
                        <span class="currency">R$</span>
                        {{
                          calculateDiscountPrice(prod).toLocaleString("pt-BR", {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })
                        }}
                      </span>

                      <span class="price-original">
                        <span class="currency">R$</span>
                        {{
                          Number(prod.price).toLocaleString("pt-BR", {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })
                        }}
                      </span>
                    </div>

                    <div v-else class="price-group">
                      <span class="price-current">
                        <span class="currency">R$</span>
                        {{
                          Number(prod.price).toLocaleString("pt-BR", {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })
                        }}
                      </span>
                    </div>
                  </div>

                  <p class="installment-text">
                    ou 5x de R$
                    {{
                      (calculateDiscountPrice(prod) / 5).toLocaleString("pt-BR", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })
                    }}
                    sem juros
                  </p>
                </div>

                <!-- Opções em OVERLAY -->
                <transition name="slide-fade">
                  <div
                    v-if="!isMobile && hoveredId === prod.id"
                    :class="[
                      'hover-options',
                      'overlay',
                      { 'overlay-wide': hasManyOptions },
                    ]"
                  >
                    <!-- Cores -->
                    <div class="option-section">
                      <div class="section-label lite">Cores</div>
                      <div class="color-row lite">
                        <button
                          v-for="(color, cIdx) in availablesCodeColors"
                          :key="cIdx"
                          v-if="color"
                          class="color-chip"
                          :class="{ 'is-selected': color === selectedColor }"
                          :style="{ background: color }"
                          @click.stop="setSelectedFastColor(color)"
                          aria-label="Selecionar cor"
                        />
                      </div>
                    </div>

                    <!-- Tamanhos -->
                    <div class="option-section">
                      <div class="section-label lite">Tamanhos</div>
                      <div class="size-row lite">
                        <button
                          v-for="(size, sIdx) in ordenateAvailablesSizes"
                          :key="sIdx"
                          v-if="size"
                          class="size-chip lite"
                          :class="{
                            'is-selected': size === selectedSize,
                            'is-disabled': !enabledSizes.includes(size),
                          }"
                          :disabled="!enabledSizes.includes(size)"
                          @click.stop="setSelectedFastSize(size)"
                        >
                          {{ size }}
                        </button>
                      </div>
                    </div>

                    <!-- CTA adicionar -->
                    <button
                      class="add-to-cart-inline-btn overlay-btn"
                      :disabled="prod.total_balance < 1"
                      @click.stop="addHoveredToCart(prod)"
                    >
                      Adicionar ao carrinho
                    </button>
                  </div>
                </transition>
              </div>
            </div>
          </div>
        </div>

        <!-- Next -->
        <button
          v-if="localItems.length > carousel.itemsPerPage"
          class="carousel-nav-btn carousel-nav-next"
          @click="nextSlide"
          :disabled="carousel.currentIndex >= localItems.length - carousel.itemsPerPage"
          aria-label="Próximo"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <polyline points="9 18 15 12 9 6"></polyline>
          </svg>
        </button>
      </div>

      <!-- Dots -->
      <div v-if="localItems.length > carousel.itemsPerPage" class="carousel-dots">
        <button
          v-for="index in Math.ceil(localItems.length / carousel.itemsPerPage)"
          :key="index"
          class="carousel-dot"
          :class="{
            'carousel-dot-active':
              carousel.currentIndex / carousel.itemsPerPage === index - 1,
          }"
          @click="goToSlide((index - 1) * carousel.itemsPerPage)"
          :aria-label="`Ir para página ${index}`"
        />
      </div>
    </div>
  </v-col>
</template>

<script>
import { mapState, mapActions, mapGetters } from "vuex";
import { s3Url, storeId } from "../../../../../Settings/global";

export default {
  name: "BuyTogetherCarouselClean",
  props: { list: { type: Array, default: () => [] } },
  data() {
    return {
      _autoColorFor: {},
      isMobile: false,
      hoveredId: null,
      quantity: 1,
      carousel: {
        currentIndex: 0,
        itemsPerPage: 4,
        touchStartX: 0,
        isDragging: false,
      },
      previewHoverId: null,
      previewOpenId: null,
      imageCarousel: {},
      imageIntervals: {},
      originalItems: [],
      localItems: [],
    };
  },
  computed: {
    ...mapGetters("BuyTogether", [
      "selectedColorName",
      "enabledSizes",
      "availablesCodeColors",
      "ordenateAvailablesSizes",
    ]),
    ...mapGetters("Cart", ["productsWithImgUrl"]),
    ...mapState("Layouts", ["layout"]),
    ...mapState("BuyTogether", ["selectedColor", "selectedSize"]),
    cartIds() {
      return (this.productsWithImgUrl || [])
        .map((p) => Number(p.id))
        .filter((id) => Number.isFinite(id));
    },
    hasManyOptions() {
      const colors = (this.availablesCodeColors || []).filter(Boolean).length;
      const sizes = (this.ordenateAvailablesSizes || []).filter(Boolean).length;
      return colors > 6 || sizes > 5;
    },
  },
  watch: {
    list: {
      immediate: true,
      deep: true,
      handler(newVal) {
        this.originalItems = Array.isArray(newVal) ? [...newVal] : [];
        this.applyExclusions();
      },
    },
    cartIds() {
      this.applyExclusions();
    },
  },
  methods: {
    ...mapActions("Layouts", ["getYPos"]),
    ...mapActions("BuyTogether", [
      "setChoseProduct",
      "setSelectedFastColor",
      "setSelectedFastSize",
      "setGridIdAndAddItemInFastCart",
      "openFastModal",
      "getItemCart",
      "getByCart",
    ]),

    // *** RESPONSIVIDADE REAL: breakpoints pra iPhone 12–17 ***
    updateIsMobile() {
      const w = window.innerWidth || document.documentElement.clientWidth;

      if (w <= 400) {
        // iPhones bem estreitos / 358 devtools / 12 mini etc
        this.isMobile = true;
        this.carousel.itemsPerPage = 1;
      } else if (w <= 768) {
        // iPhone 12–17 em pé
        this.isMobile = true;
        this.carousel.itemsPerPage = 2;
      } else if (w <= 1200) {
        this.isMobile = false;
        this.carousel.itemsPerPage = 3;
      } else {
        this.isMobile = false;
        this.carousel.itemsPerPage = 4;
      }

      const page = Math.floor(
        this.carousel.currentIndex / this.carousel.itemsPerPage
      );
      this.carousel.currentIndex = page * this.carousel.itemsPerPage;
      this.clampCarouselIndex();
    },

    joinCdn(base, path) {
      const b = (base || "").replace(/\/+$/, "");
      const p = String(path || "").replace(/^\/+/, "");
      return b && p ? `${b}/${p}` : b || p || "";
    },
    buildImgUrl(imgName, size = "300") {
      if (!imgName) return "";
      if (/\.(jpe?g|png|webp|gif)$/i.test(imgName)) {
        return this.joinCdn(
          s3Url,
          imgName.replace(/\.(jpe?g|png|webp|gif)$/i, `${size}.$1`)
        );
      }
      return this.joinCdn(s3Url, `${imgName}${size}.jpg`);
    },
    getProductImages(product) {
      const arr = product?.product_image;
      if (!Array.isArray(arr) || arr.length === 0) return [];
      return arr
        .map((i) => i?.img_name)
        .filter(Boolean)
        .map((n) => this.buildImgUrl(n, "300"));
    },
    getVisibleImages(product) {
      const imgs = this.getProductImages(product);
      const limit = this.isMobile ? 4 : 3;
      return imgs.slice(0, limit);
    },
    productImageAt(product, idx = 0) {
      const imgs = this.getVisibleImages(product);
      if (imgs.length === 0)
        return this.layout?.search?.productCard?.placeholder || "";
      const safeIdx = Math.max(0, Math.min(idx, imgs.length - 1));
      return imgs[safeIdx];
    },
    onImgError(e, isThumb = false) {
      e.target.src = this.layout?.search?.productCard?.placeholder || "";
      if (!isThumb) e.target.srcset = "";
    },
    nextImage(product) {
      const images = this.getVisibleImages(product);
      if (images.length <= 1) return;
      const currentIndex = this.imageCarousel[product.id] || 0;
      const nextIndex = (currentIndex + 1) % images.length;
      this.$set(this.imageCarousel, product.id, nextIndex);
    },
    prevImage(product) {
      const images = this.getVisibleImages(product);
      if (images.length <= 1) return;
      const currentIndex = this.imageCarousel[product.id] || 0;
      const prevIndex = currentIndex === 0 ? images.length - 1 : currentIndex - 1;
      this.$set(this.imageCarousel, product.id, prevIndex);
    },
    goToImage(product, index) {
      const max = this.getVisibleImages(product).length - 1;
      const clamped = Math.max(0, Math.min(index, max));
      this.$set(this.imageCarousel, product.id, clamped);
    },
    autoSelectSingleOptions(prod) {
      if (!prod || !prod.id) return;
      if (!this._autoColorFor) this.$set(this, "_autoColorFor", {});
      const colorsRaw = this.availablesCodeColors || [];
      const colors = colorsRaw
        .map((c) => (typeof c === "string" ? c : c?.code || c?.hex || c?.value || null))
        .filter(Boolean);
      if (colors.length !== 1) return;
      const onlyColor = colors[0];
      const already = this._autoColorFor[prod.id];
      if (already === onlyColor) return;
      if (this.selectedColor && this.selectedColor === onlyColor) {
        this.$set(this._autoColorFor, prod.id, onlyColor);
        return;
      }
      this.setSelectedFastColor(onlyColor);
      this.$set(this._autoColorFor, prod.id, onlyColor);
    },
    startImageAutoPlay(product) {
      const images = this.getVisibleImages(product);
      if (images.length <= 1) return;
      if (this.imageIntervals[product.id])
        clearInterval(this.imageIntervals[product.id]);
      const intervalId = setInterval(() => this.nextImage(product), 2500);
      this.$set(this.imageIntervals, product.id, intervalId);
    },
    stopImageAutoPlay(product) {
      if (this.imageIntervals[product.id]) {
        clearInterval(this.imageIntervals[product.id]);
        this.$delete(this.imageIntervals, product.id);
      }
    },
    onHoverItem(item) {
      this.hoveredId = item.id;
      this.setChoseProduct(item);
      if (!(item.id in this.imageCarousel))
        this.$set(this.imageCarousel, item.id, 0);
      this.startImageAutoPlay(item);
      this.$nextTick(() => {
        if (!this.isMobile) this.autoSelectSingleOptions(item);
      });
    },
    onLeaveItem() {
      if (this.hoveredId) {
        const product = this.localItems.find((p) => p.id === this.hoveredId);
        if (product) this.stopImageAutoPlay(product);
      }
      this.hoveredId = null;
    },
    hasActivePromotion(item) {
      return item.actived_promotions && item.actived_promotions.length > 0;
    },
    calculateDiscountPrice(item) {
      if (this.hasActivePromotion(item)) {
        const discountValue =
          parseFloat(item.actived_promotions[0]?.discount_value) || 0;
        return parseFloat(item.price) - Math.abs(discountValue);
      }
      return parseFloat(item.price);
    },
    async addHoveredToCart(prod) {
      try {
        await this.setGridIdAndAddItemInFastCart(this.quantity, {
          productId: Number(prod?.id || 0),
          color: this.selectedColor || null,
          size: this.selectedSize || null,
        });
        const lastHovered = this.hoveredId;
        this.quantity = 1;
        this.hoveredId = null;
        await this.getItemCart();
        const companyId = Number(storeId);
        const productIds = this.productsWithImgUrl
          .map((p) => Number(p.id))
          .filter(Boolean);
        await this.$nextTick();
        this.removeFromCarousel(prod.id);
        if (lastHovered && lastHovered === prod.id) this.stopImageAutoPlay(prod);
        await this.getByCart({
          company_id: companyId,
          product_ids: productIds,
          limit: 16,
        });
      } catch (e) {
        console.error(e);
      }
    },
    removeFromCarousel(productId) {
      this.localItems = this.localItems.filter(
        (p) => Number(p.id) !== Number(productId)
      );
      if (this.localItems.length === 0) {
        this.carousel.currentIndex = 0;
        return;
      }
      if (
        this.carousel.currentIndex >
        this.localItems.length - this.carousel.itemsPerPage
      ) {
        this.carousel.currentIndex = Math.max(
          0,
          Math.floor((this.localItems.length - 1) / this.carousel.itemsPerPage) *
            this.carousel.itemsPerPage
        );
      }
      this.clampCarouselIndex();
    },
    clampCarouselIndex() {
      const maxStart = Math.max(
        0,
        this.localItems.length - this.carousel.itemsPerPage
      );
      if (this.carousel.currentIndex > maxStart)
        this.carousel.currentIndex = maxStart;
    },
    saveScrollAndPush(prod) {
      const item = prod || this.localItems.find((p) => p.id === this.hoveredId);
      if (!item || !item.id) return;
      const pathsToExclude = ["/produto/", "/outro-caminho/", "/mais-um-caminho/"];
      const shouldSaveScroll = !pathsToExclude.some((path) =>
        this.$route.path.startsWith(path)
      );
      if (shouldSaveScroll) this.getYPos(Math.round(window.scrollY));
      const name = item.name || item.product_name || "";
      const slug = this.convertToLink(name);
      this.$router.push({ path: `/produto/${item.id}/${slug}` });
    },
    convertToLink(value) {
      return String(value)
        .replace(/_|\/|\s/g, "-")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
    },
    decreaseQuantity() {
      if (this.quantity > 1) this.quantity -= 1;
    },
    increaseQuantity() {
      this.quantity += 1;
    },
    openModal(prod) {
      this.setChoseProduct(prod);
      if (this.openFastModal) this.openFastModal(true);
    },
    nextSlide() {
      if (
        this.carousel.currentIndex <
        this.localItems.length - this.carousel.itemsPerPage
      ) {
        this.carousel.currentIndex += this.carousel.itemsPerPage;
      }
    },
    prevSlide() {
      if (this.carousel.currentIndex > 0)
        this.carousel.currentIndex -= this.carousel.itemsPerPage;
    },
    goToSlide(index) {
      this.carousel.currentIndex = index;
      this.clampCarouselIndex();
    },
    handleTouchStart(event) {
      this.carousel.touchStartX = event.touches[0].clientX;
      this.carousel.isDragging = true;
    },
    handleTouchMove(event) {
      if (!this.carousel.isDragging) return;
      const touchX = event.touches[0].clientX;
      const diff = this.carousel.touchStartX - touchX;
      if (Math.abs(diff) > 50) {
        diff > 0 ? this.nextSlide() : this.prevSlide();
        this.carousel.isDragging = false;
      }
    },
    handleTouchEnd() {
      this.carousel.isDragging = false;
    },
    isInCart(productId) {
      const id = Number(productId);
      return this.cartIds.includes(id);
    },
    applyExclusions() {
      const filtered = this.originalItems.filter((p) => !this.isInCart(p?.id));
      this.localItems = filtered;
      this.clampCarouselIndex();
    },
  },
  created() {
    if (!this._autoColorFor) {
      this._autoColorFor = {};
    }
  },
  mounted() {
    this.updateIsMobile();
    window.addEventListener("resize", this.updateIsMobile, { passive: true });
    Promise.resolve()
      .then(() => this.getItemCart?.())
      .then(() => this.applyExclusions())
      .catch(() => {});
  },
  beforeDestroy() {
    window.removeEventListener("resize", this.updateIsMobile);
  },
};
</script>

<style scoped>
/* Animations */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
@keyframes bounceIn {
  0% {
    opacity: 0;
    transform: scale(0.3);
  }
  50% {
    opacity: 1;
    transform: scale(1.05);
  }
  70% {
    transform: scale(0.9);
  }
  100% {
    transform: scale(1);
  }
}
.animate-fade-in {
  animation: fadeIn 0.6s ease-out;
}
.animate-slide-up {
  animation: slideUp 0.5s ease-out backwards;
}
.animate-bounce-in {
  animation: bounceIn 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

/* Vue transitions */
.slide-fade-enter-active {
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}
.slide-fade-leave-active {
  transition: all 0.2s cubic-bezier(0.4, 0, 1, 1);
}
.slide-fade-enter,
.slide-fade-leave-to {
  transform: translateY(6px);
  opacity: 0;
}

.buy-together-section {
  position: relative;
  padding: 0;
}
.section-divider {
  margin-bottom: 4px;
}

/* Header */
.section-header {
  text-align: start;
  margin-bottom: 16px;
  margin-top: 20px;
  border-bottom: 0.5px solid black;
}
.section-title {
  font-size: 20px;
  font-weight: 400;
  color: #1a1a1a;
  letter-spacing: -0.5px;
  position: relative;
  display: inline-block;
  font-family: "Montserrat", sans-serif !important;
}
.section-title::after {
  content: "";
  position: absolute;
  bottom: -8px;
  left: 50%;
  transform: translateX(-50%);
  width: 60px;
  height: 3px;
  border-radius: 2px;
}

/* Carousel container */
.carousel-container {
  width: 100%;
  padding: 10px 0;
  position: relative;
  overflow: visible;
  max-width: 100%;
}

/* Wrapper / track */
.carousel-wrapper {
  position: relative;
  overflow: hidden;
  width: 100%;
}
.carousel-track {
  display: flex;
  will-change: transform;
}
.carousel-item {
  flex-shrink: 0;
  padding-right: 12px;
  box-sizing: border-box;
  width: 100%;
}

/* Nav buttons */
.carousel-nav-btn {
  position: absolute;
  top: 45%;
  transform: translateY(-50%);
  width: 30px;
  height: 30px;
  border: none;
  background: linear-gradient(135deg, #1a1a1a 0%, #000 100%);
  color: #fff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 30;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}
.carousel-nav-prev {
  left: -22px;
}
.carousel-nav-next {
  right: -24px;
}
.carousel-nav-btn:hover:not(:disabled) {
  background: linear-gradient(135deg, #333 0%, #1a1a1a 100%);
  transform: translateY(-50%) scale(1.1);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.25);
}
.carousel-nav-btn:disabled {
  opacity: 0.3;
  cursor: not-allowed;
  background: #ccc;
}

/* Evita corte por ancestrais */
.buy-together-col,
.buy-together-section {
  overflow: visible;
}

/* Título produto */
.product-title {
  font-size: 16px;
  font-weight: 700;
  color: #1a1a1a;
  margin: 0;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  min-height: 34px;
}

/* Product card */
.product-card {
  position: relative;
  background: #fff;
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  height: 400px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: transform 0.25s cubic-bezier(0.4, 0, 0.2, 1),
    box-shadow 0.25s cubic-bezier(0.4, 0, 0.2, 1), height 0.2s ease;
  cursor: pointer;
  overflow: visible;
  margin-bottom: 20px;
  will-change: transform, height;
}
.product-card.tall-card {
  height: 400px;
}
.product-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.15);
}

/* Image */
.product-image-container {
  position: relative;
  width: 100%;
  height: 280px;
  background: linear-gradient(135deg, #f8f8f8 0%, #f0f0f0 100%);
  border-top-left-radius: 16px;
  border-top-right-radius: 16px;
  overflow: hidden;
}
.product-card.tall-card .product-image-container {
  height: 340px;
}
.product-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}
.product-card:hover .product-image {
  transform: scale(1.05);
}

/* Badge */
.out-of-stock-badge {
  position: absolute;
  top: 12px;
  left: 12px;
  background: rgba(0, 0, 0, 0.9);
  color: #fff;
  padding: 8px 14px;
  font-size: 12px;
  font-weight: 700;
  border-radius: 8px;
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  z-index: 5;
}

/* Eye button */
.eye-preview-wrap {
  position: absolute;
  top: 12px;
  right: 12px;
  z-index: 6;
}
.eye-btn {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  border: 0;
  cursor: pointer;
  display: grid;
  place-items: center;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(6px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transition: transform 0.15s ease, box-shadow 0.2s ease, background 0.2s ease;
}
.eye-btn:hover {
  transform: translateY(-1px) scale(1.03);
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.22);
  background: #fff;
}

/* Thumbs */
.thumbs-strip {
  position: absolute;
  bottom: 12px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 8px;
  z-index: 3;
  padding: 8px 12px;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(10px);
  border-radius: 12px;
}
.thumb-btn {
  width: 48px;
  height: 48px;
  border-radius: 8px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  overflow: hidden;
  cursor: pointer;
  transition: all 0.2s ease;
  background: #fff;
  padding: 0;
}
.thumb-btn img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.thumb-btn:hover {
  border-color: rgba(255, 255, 255, 0.8);
  transform: scale(1.1);
}
.thumb-btn.is-active {
  border-color: #fff;
  border-width: 3px;
  box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.3);
}

/* Info */
.product-info {
  display: flex;
  flex-direction: column;
  padding: 16px;
  gap: 8px;
  flex: 1;
  min-height: 180px;
}
.product-card.tall-card .product-info {
  min-height: 200px;
}

/* Overlay */
.hover-options.overlay {
  position: absolute;
  left: 12px;
  right: 12px;
  bottom: 16px;
  z-index: 7;
  display: grid;
  gap: 12px;
  padding: 12px;
  border-radius: 12px;
  background: rgba(247, 247, 248, 0.96);
  border: 1px solid #ececee;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  pointer-events: auto;
}
.overlay-wide {
  display: grid;
  grid-template-columns: 1fr;
  gap: 14px;
  padding: 14px;
}
@media (min-width: 1024px) {
  .overlay-wide {
    grid-template-columns: 1fr;
  }
}
.overlay-wide .add-to-cart-inline-btn {
  grid-column: 1 / -1;
}
.overlay-wide .option-section {
  min-width: 0;
}

.option-section {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.section-label.lite {
  font-size: 11px;
  font-weight: 700;
  color: #111;
  text-transform: uppercase;
  letter-spacing: 0.6px;
}
.color-row.lite {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.color-chip {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 2px solid rgba(0, 0, 0, 0.15);
  cursor: pointer;
  transition: all 0.15s ease;
  background-clip: padding-box;
}
.color-chip:hover {
  transform: scale(1.08);
  border-color: rgba(0, 0, 0, 0.35);
}
.color-chip.is-selected {
  border-color: #111;
  box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.06);
}
.size-row.lite {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.size-chip.lite {
  min-width: 44px;
  height: 34px;
  padding: 0 12px;
  border-radius: 10px;
  border: 1px solid #d7d7db;
  background: #fff;
  color: #111;
  font-weight: 700;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.15s ease;
}
.size-chip.lite:hover:not(.is-disabled) {
  border-color: #111;
  transform: translateY(-1px);
}
.size-chip.lite.is-selected {
  background: #111;
  color: #fff;
  border-color: #111;
}
.size-chip.lite.is-disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

/* CTA */
.add-to-cart-inline-btn.overlay-btn {
  width: 100%;
  padding: 12px;
  border-radius: 10px;
  border: none;
  background: #111;
  color: #fff;
  font-weight: 800;
  font-size: 13px;
  cursor: pointer;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  transition: transform 0.12s ease, box-shadow 0.2s ease, background 0.2s ease;
}
.add-to-cart-inline-btn.overlay-btn:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 8px 18px rgba(0, 0, 0, 0.18);
}
.add-to-cart-inline-btn.overlay-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Pricing */
.product-pricing {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.price-group {
  display: flex;
  align-items: center;
  gap: 10px;
}
.price-current {
  font-size: 22px;
  font-weight: 800;
  color: #111;
  letter-spacing: -0.5px;
}
.price-original {
  font-size: 14px;
  color: #999;
  text-decoration: line-through;
  display: inline;
}
.installment-text {
  font-size: 12px;
  color: #666;
  margin: 0;
}

/* Dots */
.carousel-dots {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-top: 24px;
}
.carousel-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: none;
  background-color: #d0d0d0;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  padding: 0;
}
.carousel-dot:hover {
  background-color: #999;
  transform: scale(1.2);
}
.carousel-dot-active {
  background-color: #1a1a1a;
  width: 32px;
  border-radius: 5px;
}

/* Mobile tweaks */
@media (max-width: 780px) {
  .carousel-nav-prev {
    left: -2px;
  }

  .carousel-container {
    padding: 0;
    max-width: 100% !important;
  }

  .carousel-item {
    padding-right: 6px;
    padding-left: 6px;
    display: flex;
    justify-content: center;
  }

  .carousel-nav-btn {
    width: 30px;
    height: 30px;
    top: 42%;
  }
  .carousel-nav-prev {
    left: 4px;
  }
  .carousel-nav-next {
    right: -30px;
  }
  .carousel-container {
    padding: 0 0px;
    padding-left: 30px;
    max-width: 380px !important;
  }

  .section-title {
    font-size: 24px;
    text-align: center;
  }
  .section-header {
    text-align: start;
    padding-top: 8px;
  }

  .product-card {
    height: 320px;
  }
  .product-image-container {
    height: 255px;
  }
  .product-info {
    min-height: 150px;
    padding: 12px;
    gap: 6px;
  }
  .product-title {
    font-size: 13px;
    min-height: 40px;
  }
  .installment-text {
    font-size: 11px;
  }

  .product-pricing br {
    display: none;
  }

  .price-group {
    flex-direction: column;
    align-items: flex-start;
    gap: 2px;
  }

  .price-current,
  .price-original {
    display: inline-flex;
    align-items: baseline;
    gap: 4px;
    line-height: 1.1;
    font-variant-numeric: tabular-nums;
  }

  .price-current .currency,
  .price-original .currency {
    font-size: 0.9rem;
  }

  .thumbs-strip {
    gap: 6px;
    padding: 6px 8px;
  }
  .thumb-btn {
    width: 36px;
    height: 36px;
  }
  .hover-options.overlay {
    display: none;
  }
}

/* telas ultra estreitas (tipo 358px) */
@media (max-width: 400px) {
  .carousel-nav-next{
    right: 20px;
  }
  .carousel-container{
    padding-left: 0px;
  }
  .product-card {
    height: 310px;
    width: 250px;
  }
  .product-image-container {
    height: 235px;
  }
}
</style>

