<template>
  <div >
    <!-- CARROSSEL estilo “do vídeo” -->
    <div v-if="layout.index.carousel.items && layout.index.carousel.items.length" class="hero-carousel px-4">
    
      <div
        class="carousel-frame"
        :style="{ height: calcHeight }"
        @mouseenter="pause"
        @mouseleave="resume"
        @touchstart.passive="pause"
        @touchend.passive="resume"
      >
        <v-carousel
          v-model="active"
          :cycle="false"                  
          :height="calcHeight"
          hide-delimiter-background
          :show-arrows="false"             
          eager
          class="index-fix hero"
          :continuous="true"
        >
          <v-carousel-item
            v-for="(item, i) in layout.index.carousel.items"
            :key="'slide-'+i"
            :href="item.link"
            class="image-size"
          >
            <v-img
              :src="item.src"
              :alt="item.alt || ('Slide ' + (i+1))"
              class="hero-img"
              cover
            />
          </v-carousel-item>
        </v-carousel>

        <!-- Arrows custom (somem no mobile) -->
        <button v-if="!$vuetify.breakpoint.smAndDown" class="nav-btn nav-prev" @click="prev" aria-label="Anterior">
          <v-icon color="white">mdi-chevron-left</v-icon>
        </button>
        <button v-if="!$vuetify.breakpoint.smAndDown" class="nav-btn nav-next" @click="next" aria-label="Próximo">
          <v-icon color="white">mdi-chevron-right</v-icon>
        </button>
      </div>

      <!-- Dots externos abaixo -->
      <div class="carousel-dots bottom">
        <span
          v-for="(it, i) in layout.index.carousel.items"
          :key="'dot-bottom-'+i"
          class="dot"
          :class="{ active: active === i }"
          @click="goTo(i)"
        />
      </div>
    </div>
  </div>
</template>

<script>
import { mapState } from "vuex";
import SimpleSearch from "@/components/body/productSession/search/components/searchComponents/simpleSearchCoponent";

export default {
  components: { SimpleSearch },
  data() {
    return {
      searchText: "",
      active: 0,
      timer: null,
      calcHeight: "320px",   // atualizado no mounted e resize
    };
  },
  computed: {
    ...mapState("Layouts", ["layout"]),
    intervalMs() {
      // usa seu layout ou fallback 5s
      const v = parseInt(this.layout?.index?.carousel?.interval, 10);
      return Number.isFinite(v) && v > 0 ? v : 5000;
    },
    ratio() {
      // usa frameRate como aspect ratio (largura * ratio = altura)
      const r = Number(this.layout?.index?.carousel?.frameRate);
      return Number.isFinite(r) && r > 0 ? r : 0.4; // fallback 0.4
    },
    itemsCount() {
      return this.layout?.index?.carousel?.items?.length || 0;
    }
  },
  methods: {
    next() {
      if (!this.itemsCount) return;
      this.active = (this.active + 1) % this.itemsCount;
    },
    prev() {
      if (!this.itemsCount) return;
      this.active = (this.active - 1 + this.itemsCount) % this.itemsCount;
    },
    goTo(i) {
      if (i >= 0 && i < this.itemsCount) this.active = i;
    },
    startAuto() {
      this.clearAuto();
      this.timer = setInterval(() => {
        this.next();
      }, this.intervalMs);
    },
    clearAuto() {
      if (this.timer) {
        clearInterval(this.timer);
        this.timer = null;
      }
    },
    pause() { this.clearAuto(); },
    resume() { this.startAuto(); },
    onResize() {
      const w = process.client ? window.innerWidth : 1024;
      this.calcHeight = `${Math.round(w * this.ratio)}px`;
    },
    search() {
      if (this.searchText && this.searchText.length > 0) {
        this.$router.push(`/busca/texto/${this.searchText}`);
        this.searchText = "";
      }
    },
  },
  mounted() {
    if (process.client) {
      window.addEventListener("resize", this.onResize);
      this.onResize();
      this.startAuto();
    }
  },
  beforeDestroy() {
    if (process.client) {
      window.removeEventListener("resize", this.onResize);
    }
    this.clearAuto();
  },
};
</script>

<style scoped>
/* Img full-bleed com cover e cantos suaves, vibe “vídeo” */
.hero-carousel { width: 100%; }
.carousel-frame {
  position: relative;
  border-radius: 12px;
  overflow: hidden;
}
.hero :deep(.v-carousel__controls) { display: none !important; } /* usamos dots externos */
.hero-img { width: 100%; height: 100%; object-fit: cover; }

/* Dots externos */
.carousel-dots {
  display: flex;
  justify-content: center;
  gap: 8px;
  padding: 10px 0 8px;
}
.carousel-dots.bottom { padding: 8px 0 14px; }
.dot {
  width: 8px; height: 8px; border-radius: 999px;
  background: #cfd6e4; transition: all .2s ease;
  cursor: pointer;
}
.dot.active {
  background: #000;
  width: 24px;
}

/* Setas redondas pretas sobrepostas (desktop apenas) */
.nav-btn {
  position: absolute;
  top: 50%; transform: translateY(-50%);
  width: 40px; height: 40px; border-radius: 999px;
  background: rgba(0,0,0,0.7);
  border: 0; display: flex; align-items: center; justify-content: center;
  cursor: pointer;
}
.nav-prev { left: 10px; }
.nav-next { right: 10px; }
.nav-btn:hover { background: rgba(0,0,0,0.85); }

/* Estilo geral existente */
.image-size { width: 100%; height: 100%; object-fit: cover; }
.image-with-gradient { display: flex; justify-content: center; align-items: center; }
.index-fix :deep(.v-carousel__controls) { z-index: 1; }



/* Responsivo */
@media (max-width: 1024px) {
  .image-size { height: auto; max-height: 500px; }
}
@media (max-width: 768px) {
  .image-size { object-position: center; height: auto; max-height: 300px; }
  .image-with-gradient { flex-direction: column; padding: 10px; }
  .nav-btn { display: none; } /* sem setas no mobile */
}
@media (max-width: 480px) {
  .image-size { max-height: 250px; }
  .search-container { max-width: 100%; }
  .search-input { font-size: 13px; }
}
</style>
