<template>
  <v-container  class="px-0 highlight-wrapper">
    <!-- LINHA SUPERIOR: 2 BANNERS -->
    <v-row no-gutters class="mb-4">
      <v-col
        v-for="(banner, index) in topBannersNormalized"
        :key="'top-' + index"
        cols="12"
        md="6"
        
        :class="{ 'pl-md-1': index === 1 }"
      >
        <router-link :to="banner.route" class="highlight-link">
          <v-row no-gutters class="highlight-banner ">
            <!-- IMAGEM -->
            <v-col cols="12" md="6">
              <v-img
                :src="banner.image"
                height="220px"
                cover
                class="highlight-image"
              />
            </v-col>

            <!-- BLOCO CORAL -->
            <v-col cols="12" md="6">
              <div class="highlight-text-block">
                <h3 class="highlight-title">
                  {{ banner.title }}
                </h3>
                <p class="highlight-subtitle">
                  {{ banner.subtitle }}
                </p>
              </div>
            </v-col>
          </v-row>
        </router-link>
      </v-col>
    </v-row>

    <!-- LINHA INFERIOR: 1 BANNER 12 COLS -->
    <v-row no-gutters>
      <v-col cols="12">
        <router-link :to="bottomBannerNormalized.route" class="highlight-link">
          <v-row no-gutters class="highlight-banner">
            <!-- IMAGEM -->
            <v-col cols="12" md="6">
              <v-img
                :src="bottomBannerNormalized.image"
                height="220px"
                cover
                class="highlight-image"
              />
            </v-col>

            <!-- BLOCO CORAL -->
            <v-col cols="12" md="6">
              <div class="highlight-text-block">
                <h3 class="highlight-title">
                  {{ bottomBannerNormalized.title }}
                </h3>
                <p class="highlight-subtitle">
                  {{ bottomBannerNormalized.subtitle }}
                </p>
              </div>
            </v-col>
          </v-row>
        </router-link>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  name: "CategoryHighlightStrips",
  props: {
    topBanners: {
      type: Array,
      default: () => [],
    },
    bottomBanner: {
      type: Object,
      default: () => ({}),
    },
  },
  computed: {
    topBannersNormalized() {
      if (this.topBanners.length) return this.topBanners;

      return [
        {
          image: "https://i.ibb.co/5gsS77hD/fashion-3555645-1920.jpg",
          title: "Outlooks",
          subtitle: "pra dar um up no look",
          route: "/busca/texto/outlooks",
        },
        {
          image: "https://granshopping.s3.amazonaws.com/products/97/97092220251625151168691000.jpg",
          title: "Ultimos Pares",
          subtitle: "as queridinhas do momento",
          route: "/busca/texto/vestidos",
        },
      ];
    },
    bottomBannerNormalized() {
      if (this.bottomBanner && Object.keys(this.bottomBanner).length) {
        return this.bottomBanner;
      }

      return {
        image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
        title: "New in",
        subtitle: "conforto e estilo todo dia",
        route: "/busca/new-in",
      };
    },
  },
};
</script>

<style scoped>
.highlight-wrapper {
  margin-top: 24px;
  max-width: 1280px;
  margin-bottom: 40px;
}

.highlight-link {
  text-decoration: none;
  display: block;
}

.highlight-banner {
  background-color: transparent;
}

.highlight-image {
  border-radius: 10px 0 0 10px;
}

.highlight-text-block {
  height: 100%;
  background-color: #e5cfc8; /* coralzinho da referência */
  color: #fff;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border-radius: 0 10px 10px 0;
  text-align: center;
  padding: 24px 16px;
}

.highlight-title {
  font-family: "lexend", "sans-serif" !important;
  font-size: 2rem;
  letter-spacing: 3px;
  text-transform: uppercase;
  margin: 0 0 6px;
}

.highlight-subtitle {
  font-family: "lexend", "sans-serif" !important;
  font-size: 0.95rem;
  margin: 0;
}

/* MOBILE AJUSTES */
@media (max-width: 960px) {
  .highlight-image {
    border-radius: 4px 4px 0 0;
  }
  .highlight-text-block {
    border-radius: 0 0 4px 4px;
  }

.highlight-banner {
 margin-bottom: 10px;
}
}
</style>
