<template>
  <v-container class="px-0 px-md-3 categories-wrapper">
    <!-- TÍTULO -->
    <v-row justify="center" class="mb-6">
      <v-col cols="12" class="text-center">
        <h2 class="section-title">
          {{ title || 'NAVEGUE POR CATEGORIA' }}
        </h2>
        <div class="section-underline"></div>
      </v-col>
    </v-row>

    <!-- CÍRCULOS DE CATEGORIAS -->
    <v-row
      justify="center"
      align="center"
      class="categories-row"
      no-gutters
    >
      <v-col
        v-for="(category, index) in normalizedCategories"
        :key="index"
        cols="4"
        sm="2"
        class="text-center mb-6"
      >
        <router-link
          :to="category.route"
          class="category-link"
          @click.native="handleCategoryClick(category)"
        >
          <div class="category-avatar-wrapper">
            <v-img
              :src="category.image"
              :alt="category.categoryName"
              :lazy-src="placeholderImage"
              class="category-avatar"
              cover
            >
              <template v-slot:placeholder>
                <v-row
                  class="fill-height ma-0"
                  align="center"
                  justify="center"
                >
                  <v-progress-circular indeterminate color="primary" />
                </v-row>
              </template>
            </v-img>
          </div>
          <p class="category-label">
            {{ category.categoryName }}
          </p>
        </router-link>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  name: "CategoryCircleGrid",
  props: {
    title: {
      type: String,
      default: "NAVEGUE POR DEPARTAMENTO",
    },
    categories: {
      type: Array,
      default: () => [],
    },
    placeholderImage: {
      type: String,
      default:
        "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMTgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIiBmaWxsPSIjOTk5Ij5DYXJyZWdhbmRvLi4uPC90ZXh0Pjwvc3ZnPg==",
    },
  },
  data() {
    return {
      defaultCategories: [
        {
          image: "https://i.ibb.co/B2jPXsL9/conceito-de-maquete-de-camisa-com-roupas-simples.jpg",
          categoryName: "Camisas",
          route: "/busca/calCados/camisas",
        },
        {
          image: "https://i.ibb.co/B29KVv9W/mulher-vestindo-vestido-de-verao.jpg",
          categoryName: "Vestidos",
          route: "/busca/calCados/vestidos",
        },
        {
          image: "https://i.ibb.co/5xgDqjrt/sapatos.jpg",
          categoryName: "Saltos",
          route: "/busca/calCados/saltos",
        },
        {
          image: "https://i.ibb.co/pvvdP6Dd/perto-da-senhora-de-vestido-preto-com-pulseira-de-couro-elegante-em-pe-ao-ar-livre-moda-feminina.jpg",
          categoryName: "Cintos",
          route: "/busca/acessorios/cintos",
        },
        // {
        //   image: "https://via.placeholder.com/300x300?text=Tenis",
        //   categoryName: "TÊNIS",
        //   route: "/busca/tenis",
        // },
        // {
        //   image: "https://via.placeholder.com/300x300?text=Scarpins",
        //   categoryName: "SCARPINS",
        //   route: "/busca/scarpins",
        // },
      ],
    };
  },
  computed: {
    normalizedCategories() {
      return this.categories && this.categories.length
        ? this.categories
        : this.defaultCategories;
    },
  },
  methods: {
    handleCategoryClick(category) {
      this.$emit("category-click", category);
      if (window.gtag) {
        window.gtag("event", "category_click", {
          category_name: category.categoryName,
          category_route: category.route,
        });
      }
    },
  },
};
</script>

<style scoped>
.categories-wrapper {
  padding-top: 40px;
  padding-bottom: 0px;
  background-color: #ffffff;
}

.section-title {
  font-family: "lexend", sans-serif;
  font-weight: 600;
  letter-spacing: 2px;
  font-size: 1.1rem;
  text-transform: uppercase;
  color: #253753;
}

.section-underline {
  width: 40px;
  height: 3px;
  margin: 10px auto 0;
  background-color: #f07b6a; /* aquele coralzinho da imagem */
  border-radius: 999px;
}

.categories-row {
  max-width: 1200px;
  margin: 0 auto;
}

.category-link {
  text-decoration: none;
}

.category-avatar-wrapper {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 8px;
}

.category-avatar {
  border-radius: 50%;
  overflow: hidden;
  width: 140px;
  height: 140px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.category-link:hover .category-avatar {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
}

.category-label {
  margin: 0;
  font-family: "Poppins", sans-serif;
  font-size: 0.85rem;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: #253753;
}

@media (max-width: 600px) {
  .category-avatar {
    width: 100px;
    height: 100px;
  }
}
</style>
