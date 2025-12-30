<template>
  <div :style="layout.search.category.main" translate="no">
    <div class="container-2 mb-10" style="margin: 0 auto">

      <v-row v-show="spinner == false" justify="center" style="margin-bottom: 80px !important">
        <v-col class="category-responsiv" align="center" :md="layout.search.category.accordion.cols"
          :xl="layout.search.category.accordion.xl" cols="12" v>
          <v-card class="category-card mb-4" v-show="spinner == false" v-if="sectionName" rounded="xl">
            <v-img :src="randomCategoryImg" height="160" class="category-img">
              <div class="overlay-category">
                <h2 class="overlay-title">{{ sectionName }}</h2>
                <p class="overlay-subtitle mb-0">{{ subtitle }}</p>
              </div>
            </v-img>
          </v-card>
          <accordion-filter-search />

        </v-col>
        <v-col class="sm-pt-0 px-0 justify-center gs" :md="layout.search.category.items.cols"
          :xl="layout.search.category.items.xl" :xs="layout.search.category.items.xs" cols="12" align="center">
          <simple-search class="card-category" />
        </v-col>
           <FastModalCart
                attach="body"
                style="z-index: 999999 !important"
                v-if="$vuetify.breakpoint.smAndDown"
                :modal="modalFast"
                :itemCart="selectedItemModal"
              />

              <FastModalCartDesk
                attach="body"
                style="z-index: 999999 !important"
                v-else
                :modal="modalFast"
                :itemCart="selectedItemModal"
              />
      </v-row>
    </div>
  </div>
</template>

<script>
import SimpleSearch from "@/components/body/productSession/search/components/searchComponents/simpleSearchCoponent";
import { mapState, mapGetters } from "vuex";
import accordionFilterSearch from "@/components/body/productSession/search/components/searchComponents/components/accordionFilterSearch";
import FastModalCart from "./components/modal/FastModalCart.vue";
import FastModalCartDesk from "./components/modal/FastModalCartDesk.vue";

export default {
  components: {
    SimpleSearch,
    accordionFilterSearch,
    FastModalCart,
    FastModalCartDesk
  },
  data() {
    return {
       randomCategoryImg: null,
      randomImages: [
        "https://i.ibb.co/B2jPXsL9/conceito-de-maquete-de-camisa-com-roupas-simples.jpg",
        "https://i.ibb.co/B29KVv9W/mulher-vestindo-vestido-de-verao.jpg",
        "https://i.ibb.co/5xgDqjrt/sapatos.jpg",
        "https://i.ibb.co/pvvdP6Dd/perto-da-senhora-de-vestido-preto-com-pulseira-de-couro-elegante-em-pe-ao-ar-livre-moda-feminina.jpg",
      ]
    }
  },
  computed: {
    ...mapState("Search", ["list", "sectionName","subtitle", "colors"]),
    ...mapState("Product", ["selectedItemModal","modalFast"]),
    ...mapState("Layouts", ["layout"]),
    ...mapState("Utils", ["spinner"]),
    ...mapGetters("Search", ["ordenatedSizesFromFilter"]),
  },
   mounted() {
    window.scrollTo(0, 0);
    localStorage.removeItem("scrollPosition");

    // Define imagem aleatória
    this.randomCategoryImg =
      this.randomImages[Math.floor(Math.random() * this.randomImages.length)];
  }
};
</script>
<style scoped>
.container-2 {
  max-width: 1600px !important;
  width: 95%;
}

.category-responsiv {
  width: 95% !important;
  text-align: left !important;
  margin-top: 15px;
}

.category-card {
  overflow: hidden;
  border-radius: 14px !important;
}

.category-img {
  object-fit: cover;
  filter: brightness(0.85);
}

.overlay-category {
  position: absolute;
  inset: 0;
  /* cobre tudo */
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  background: rgba(0, 0, 0, 0.45);
  /* escurecimento suave */
  backdrop-filter: blur(2px);
  /* leve blur moderno */

  text-align: center;
  padding: 10px;
}

.overlay-title {
  font-family: 'lexend', 'sans-serif' !important;
  color: #ffffff;
  font-weight: 900;
  font-size: 1.8rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin: 0;
}

.overlay-subtitle {
  color: rgba(255, 255, 255, 0.9);
  font-size: 0.9rem;
  margin-top: 6px;
  letter-spacing: 1px;
}

@media (max-width: 600px) {
  .overlay-title {
    font-size: 1.2rem;
  }

  .overlay-subtitle {
    font-size: 0.75rem;
  }
}


.cat-title {
  color: #fff;
  font-size: 1.3rem;
  font-weight: 700;
  margin: 0;
}

.cat-subtitle {
  color: #fff;
  font-size: 0.8rem;
  letter-spacing: 1px;
  font-weight: 400;
}

.gs {
  max-width: 1280px;
  margin: auto;
}

@media screen and(max-width: 1502px) {
  .category-responsiv {
    margin-left: 10px !important;
  }
}

@media screen and(max-width: 960px) {
  .category-responsiv {
    display: none !important;
  }
}

.card-category {
  margin: 0 0 0 0 !important;
  text-align: start !important;
}
</style>