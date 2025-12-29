<template>
  <div>
    <!-- Carrossel Principal -->

    <div class="pl-4 pr-4 row">
      <div
        v-for="(card, i) in layout.index.cards"
        :key="i"
        class="col-md-6 col-sm-6 col-xs-12"
      >
        <v-card>
          <v-img
            :src="card.src"
            class="white--text align-center"
            gradient="to bottom, rgba(0,0,0,.1), rgba(0,0,0,.5)"
            height="500px"
          >
            <h1 class="text-center font-size">{{ card.title }}</h1>
            <div class="text-center">
              <v-btn :href="card.link" class="white--text" outlined>Compre Agora˜</v-btn>
            </div>
          </v-img>
        </v-card>
      </div>
    </div>

   
</div>
</template>

<script>
import { mapState } from "vuex";
import SimpleSearch from "@/components/body/productSession/search/components/searchComponents/simpleSearchCoponent";


export default {
  computed: {
    ...mapState("Layouts", ["layout"]),
  },
  components: {
    SimpleSearch,
  },
  data() {
    return {
      cycle: true, // Controle de ciclo do carrossel
      calcHeight: "650px", // Altura padrão do carrossel
      relatedIcons: [
        {
          icon: "mdi-basket-outline",
          title: "Só na Cobasi",
          description: "Produtos exclusivos",
          color: "green",
          route: "/produtos-exclusivos", // Rota para o ícone
        },
        {
          icon: "mdi-account-group-outline",
          title: "Amigo Cobasi",
          description: "Pontue e economize",
          color: "orange",
          route: "/amigo-cobasi", // Rota para o ícone
        },
        {
          icon: "mdi-calendar-check-outline",
          title: "Compra Programada",
          description: "Programe e economize",
          color: "amber",
          route: "/quem-somos", // Rota para o ícone
        },
        {
          icon: "mdi-scissors-cutting",
          title: "Serviços Pet",
          description: "Banho & Tosa e mais!",
          color: "cyan",
          route: "/servicos-pet", // Rota para o ícone
        },
        {
          icon: "mdi-heart-outline",
          title: "Cobasi Cuida",
          description: "Transformando vidas",
          color: "teal",
          route: "/cobasi-cuida", // Rota para o ícone
        },
      ],
    };
  },
  methods: {
    onResize() {
      this.calcHeight = `${Math.min(
        Math.max(window.innerWidth * this.layout.index.carousel.frameRate, 650),
        1200
      )}px`;
    },
  },
  created() {
    if (process.client) {
      window.addEventListener("resize", this.onResize);
      this.onResize();
    }
  },
  destroyed() {
    if (process.client) {
      window.removeEventListener("resize", this.onResize);
    }
  },
};
</script>

<style scoped>
.image-size {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.image-with-gradient {
  display: flex;
  justify-content: center;
  align-items: center;
}

.index-fix >>> .v-carousel__controls {
  z-index: 0;
}

.related-icons-container {
  background-color: #f9f9f9;
  padding: 30px 0;
  border-radius: 8px;
}

.related-icon-item {
  text-align: center;
}

.related-icon-card {
  background: transparent;
  padding: 10px 0;
  transition: box-shadow 0.3s ease, transform 0.3s ease;
}

.related-icon-card:hover {
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);
  transform: translateY(-5px);
}

.related-icon {
  font-size: 36px;
  margin-bottom: 10px;
}

.icon-title {
  font-size: 1.1rem;
  font-weight: bold;
  margin: 5px 0;
  color: #333;
}

.icon-description {
  font-size: 0.9rem;
  color: #666;
  margin: 0;
}

/* Responsividade */
@media (max-width: 768px) {
  .icon-title {
    font-size: 1rem;
  }

  .icon-description {
    font-size: 0.8rem;
  }
}
</style>

