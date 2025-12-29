<template>
  <v-container class="mobile-categories-container px-3">
    <!-- Grid de 4 categorias estáticas -->
      <v-row justify="center" class="mb-6">
      <v-col cols="12" class="text-center">
        <h2 class="section-title">
          {{ title || 'NAVEGUE POR CATEGORIA' }}
        </h2>
        <div class="section-underline"></div>
      </v-col>
    </v-row>
    <div class="categories-grid">
        
      <div 
        v-for="(category, index) in categories" 
        :key="index"
        class="category-card"
      >
        <router-link 
          :to="category.route" 
          class="category-link d-flex align-center justify-center flex-column"
          @click.native="handleCategoryClick(category)"
        >
          <div class="category-image-wrapper">
            <v-img
              :src="category.image"
              :alt="category.categoryName"
              class="category-image"
              aspect-ratio="1"
              cover
            >
              <template v-slot:placeholder>
                <v-row class="fill-height ma-0" align="center" justify="center">
                  <v-progress-circular indeterminate color="primary"></v-progress-circular>
                </v-row>
              </template>
            </v-img>
          </div>
          <p class="category-label">{{ category.categoryName }}</p>
        </router-link>
      </div>
    </div>
  </v-container>
</template>
<script>
export default {
  name: 'MobileCategories',
  props: {
    categories: {
      type: Array,
      default: () => [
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
      ]
    }
  },
  methods: {
    handleCategoryClick(category) {
      this.$emit('category-click', category);
      if (window.gtag) {
        window.gtag('event', 'category_click', {
          category_name: category.categoryName,
          category_route: category.route
        });
      }
    }
  }
}
</script>

<style scoped>
.mobile-categories-container {
  padding-top: 12px;
  padding-bottom: 12px;
}

/* Grid fixo: 4 colunas, cabe na tela mobile */
.categories-grid {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
  padding: 0 5px;
}

/* Card compacto */
.category-card {
  display: flex;
  justify-content: center;
}

.category-link {
  text-decoration: none;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
}

/* Diminuí tamanho para caber folgado em 360–393px */
.category-image-wrapper {
  width: 100%;
  height: 90px;
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 1px 6px rgba(0,0,0,0.08);
  transition: transform .2s ease, box-shadow .2s ease;
  margin-bottom: 8px;
}

.category-link:active .category-image-wrapper {
  transform: scale(0.96);
  box-shadow: 0 1px 4px rgba(0,0,0,0.12);
}

.category-image {
  width: 100%;
  height: 90px;
  border-radius: 14px;
}

.category-label {
  text-align: center;
  font-size: 12px;
  font-weight: 500;
  color: #1f2937;
  margin: 0;
  line-height: 1.2;
  max-width: 80px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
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


/* Some o bloco todo no desktop; grid maior você usa em outro lugar */
@media (min-width: 768px) {
  .mobile-categories-container { display: none; }
}

/* Telas minúsculas ainda cabem as 4 */
@media (max-width: 340px) {
  .category-image-wrapper {
    width: 64px;
    height: 64px;
  }
  .category-label {
    font-size: 11px;
    max-width: 72px;
  }
}
</style>
