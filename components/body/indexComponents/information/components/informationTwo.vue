<template>
  <v-container class="px-0 px-md-3 category-mosaic">
    <v-row no-gutters>
      
      <!-- BANNER GRANDE ESQUERDA -->
      <v-col cols="12" md="6" class="pr-md-2 banner-wrapper">
        <router-link :to="banner.route" class="banner-link">
          <v-img
            :src="banner.image"
            class="banner-image"
            height="600px"
            cover
          >
            <template v-slot:placeholder>
              <v-row class="fill-height ma-0" align="center" justify="center">
                <v-progress-circular indeterminate color="primary"/>
              </v-row>
            </template>
          </v-img>
        </router-link>
      </v-col>

      <!-- MOSAICO DIREITA -->
      <v-col cols="12" md="6" class="pl-md-2">
        <v-row no-gutters>
          <v-col
            v-for="(category, index) in categoriesNormalized"
            :key="index"
            cols="6"
            class="pa-1"
          >
            <router-link :to="category.route" class="category-box">
              <v-img
                :src="category.image"
                class="category-image"
                height="295px"
                cover
              >
                <template v-slot:placeholder>
                  <v-row class="fill-height ma-0" align="center" justify="center">
                    <v-progress-circular indeterminate color="primary"/>
                  </v-row>
                </template>

                <!-- TEXTO centralizado -->
                <div class="category-overlay">
                  <p class="category-label">{{ category.label }}</p>
                </div>
              </v-img>
            </router-link>
          </v-col>
        </v-row>
      </v-col>

    </v-row>
  </v-container>
</template>

<script>
export default {
  name: "CategoryMosaic",
  props: {
    banner: {
      type: Object,
      default: () => ({
        image: "https://via.placeholder.com/800x800?text=Banner",
        route: "/black-friday"
      })
    },
    categories: {
      type: Array,
      default: () => []
    }
  },
  computed: {
    categoriesNormalized() {
      if (this.categories.length) return this.categories;

      return [
        {
          image: "https://via.placeholder.com/600?text=Perfumes",
          label: "perfumes",
          route: "/busca/perfumes"
        },
        {
          image: "https://via.placeholder.com/600?text=Tenis",
          label: "tênis",
          route: "/busca/tenis"
        },
        {
          image: "https://via.placeholder.com/600?text=Sandalias",
          label: "sandálias",
          route: "/busca/sandalias"
        },
        {
          image: "https://via.placeholder.com/600?text=Masculino",
          label: "masculino",
          route: "/busca/masculino"
        }
      ];
    }
  }
};
</script>

<style scoped>
.category-mosaic {
  margin-top: 20px;
  margin-bottom: 40px;
}

.banner-image {
  border-radius: 8px;
  overflow: hidden;
}

.category-box {
  text-decoration: none;
  display: block;
}

.category-image {
  border-radius: 8px;
  overflow: hidden;
  position: relative;
}

.category-overlay {
  position: absolute;
  inset: 0;
  background: rgba(20, 20, 20, 0.35);
  display: flex;
  align-items: center;
  justify-content: center;
}

.category-label {
  color: white;
  font-family: "Poppins", sans-serif;
  font-size: 1.4rem;
  text-transform: lowercase;
  letter-spacing: 1px;
  margin: 0;
}

@media (max-width: 960px) {
  .banner-image {
    height: 350px !important;
  }
}
</style>
