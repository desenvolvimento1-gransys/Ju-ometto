<template>
  <div class="filters-wrapper">
    <v-row no-gutters>
      <v-col class="pr-2 pr-sm-0" cols="6" md="12">
        <div class="filter-bar mb-4">
          <!-- Tamanho -->
          <v-menu
            offset-y
            transition="fade-transition"
            v-model="open.size"
            :close-on-content-click="false"
            width="100%"
            max-width="100%"
          >
            <template v-slot:activator="{ on, attrs }">
              <button class="filter-segment" v-bind="attrs" v-on="on">
                <span class="seg-label">Tamanho</span>
                <v-icon small>mdi-menu-down</v-icon>
              </button>
            </template>

            <div class="dropdown-card" v-if="sizes && sizes.length > 0">
              <div
                class="size-grid"
                :class="{ 'size-grid--mobile': $vuetify.breakpoint.smAndDown }"
              >
                <v-chip
                  v-for="(item, idx) in ordenatedSizesFromFilter"
                  :key="'size-'+idx"
                  class="size-chip"
                  :outlined="!selectedSizesPage.includes(item.size)"
                  :color="selectedSizesPage.includes(item.size) ? 'primary' : ''"
                  @click="toggleSize(item.size)"
                  label
                >
                  {{ item.size }}
                </v-chip>
              </div>

              <div class="dropdown-actions">
                <v-btn small text @click="clearSizes">Limpar</v-btn>
                <v-spacer/>
                <v-btn small color="primary" @click="applyAndClose('size')">
                  Aplicar
                </v-btn>
              </div>
            </div>
            
            <!-- Mensagem quando não há tamanhos -->
            <div class="dropdown-card" v-else>
              <div class="text-center py-4">
                <v-icon>mdi-information-outline</v-icon>
                <p class="mt-2 mb-0">Nenhum tamanho disponível</p>
              </div>
            </div>
          </v-menu>
        </div>
      </v-col>

      <v-col class="pl-2 pl-sm-0" md="12" cols="6">
        <div class="filter-bar">
          <!-- Cor -->
          <v-menu
            offset-y
            transition="fade-transition"
            v-model="open.color"
            :close-on-content-click="false"
            max-width="100%"      
          >
            <template v-slot:activator="{ on, attrs }">
              <button class="filter-segment" v-bind="attrs" v-on="on">
                <span class="seg-label">cor</span>
                <v-icon small>mdi-menu-down</v-icon>
              </button>
            </template>

            <div class="dropdown-card" v-if="colors && colors.length > 0">
              <div
                class="color-grid"
                :class="{ 'color-grid--mobile': $vuetify.breakpoint.smAndDown }"
              >
                <button
                  v-for="(c, idx) in colors"
                  :key="'color-'+idx"
                  type="button"
                  class="color-item"
                  @click="toggleColor(c.color)"
                >
                  <span
                    class="swatch"
                    :style="{ background: swatchColor(c.color) }"
                  ></span>
                  <span class="color-name">{{ c.color }}</span>
                  <span
                    class="ring"
                    v-if="selectedColorsPage.includes(c.color)"
                  ></span>
                </button>
              </div>

              <div class="dropdown-actions">
                <v-btn small text @click="clearColors">Limpar</v-btn>
                <v-spacer/>
                <v-btn small color="primary" @click="applyAndClose('color')">
                  Aplicar
                </v-btn>
              </div>
            </div>
            
            <!-- Mensagem quando não há cores -->
            <div class="dropdown-card" v-else>
              <div class="text-center py-4">
                <v-icon>mdi-information-outline</v-icon>
                <p class="mt-2 mb-0">Nenhuma cor disponível</p>
              </div>
            </div>
          </v-menu>
        </div>
      </v-col>
    </v-row>
  </div>
</template>

<script>
import { mapState, mapActions, mapGetters } from "vuex";

export default {
  data() {
    return {
      open: { size: false, color: false, order: false },
            panel: [0, 1],
      selectedSizesPage: [],
      selectedColorsPage: [],
    };
  },
  
  computed: {
    ...mapState("Search", [
      "colors",
      "sizes",
      "selectedSizes",
      "selectedColors",
    ]),
    ...mapGetters("Search", ["ordenatedSizesFromFilter"]),
       ...mapState("Layouts", ["layout", "config"]),
  },
  
  // MUDANÇA IMPORTANTE: Removi os watchers e usei created/mounted
  created() {
    // Inicializa com os valores já selecionados no Vuex
    if (this.selectedSizes) {
      this.selectedSizesPage = [...this.selectedSizes];
    }
    if (this.selectedColors) {
      this.selectedColorsPage = [...this.selectedColors];
    }
  },
  
  methods: {
   ...mapActions("Search", [
      "setSelectedColors",
      "setSelectedSizes",
      "defaultSearch",
      "cleanSelectedColors",
      "cleanSelectedSizes",
      "cleanSizes",
      "cleanColors",
    ]),

    // toggles
    toggleSize(size) {
      const i = this.selectedSizesPage.indexOf(size);
      if (i >= 0) {
        this.selectedSizesPage.splice(i, 1);
      } else {
        this.selectedSizesPage.push(size);
      }
      // Aplica imediatamente (igual ao segundo componente)
      this.setSelectedSizes(this.selectedSizesPage);
      this.defaultSearch();
    },
    
    toggleColor(color) {
      const i = this.selectedColorsPage.indexOf(color);
      if (i >= 0) {
        this.selectedColorsPage.splice(i, 1);
      } else {
        this.selectedColorsPage.push(color);
      }
      // Aplica imediatamente (igual ao segundo componente)
      this.setSelectedColors(this.selectedColorsPage);
      this.defaultSearch();
    },

    // apply
    applyAndClose(kind) {
      if (kind === "size") {
        this.setSelectedSizes(this.selectedSizesPage);
        this.defaultSearch();
      }
      if (kind === "color") {
        this.setSelectedColors(this.selectedColorsPage);
        this.defaultSearch();
      }
      this.open[kind] = false;
    },

    // clear
    clearSizes() {
      this.selectedSizesPage = [];
      this.setSelectedSizes([]);
      this.defaultSearch();
    },
    
    clearColors() {
      this.selectedColorsPage = [];
      this.setSelectedColors([]);
      this.defaultSearch();
    },

    swatchColor(name) {
      const map = {
        preto: "#111", black: "#111",
        branco: "#eee", white: "#eee",
        vermelho: "#ff6b6b",
        verde: "#9ed2a1",
        azul: "#6ba8ff",
        roxo: "#a28cff",
        lilas: "#b9a7ff",
        amarelo: "#ffe38a",
        rosa: "#f8a0c9",
        marrom: "#8b5e3c",
        bege: "#e8d7b4",
        cinza: "#cfcfcf",
      };
      const key = String(name || "").toLowerCase();
      return map[key] || "#e0e0e0";
    },
     checkSize() {
      // if (window.innerWidth <= 960) {
      this.panel = null;
      // } else {
      // this.panel = [0, 1];
      // }
    },
  },
  watch: {
    selectedSizesPage: function () {
      this.setSelectedSizes(this.selectedSizesPage);
      this.defaultSearch();
    },
    selectedColorsPage: function () {
      this.setSelectedColors(this.selectedColorsPage);
      this.defaultSearch();
    },
  },
  mounted() {
    if (process.client) {
      window.addEventListener("resize", this.checkSize);
      this.checkSize();
    }
    
  },
   destroyed() {
    this.cleanSelectedColors();
    this.cleanSelectedSizes();
    this.cleanSizes();
    this.cleanColors();
  },
  
  // MUDANÇA: Removi os métodos destroyed que limpavam os dados
  // Isso pode estar interferindo com o funcionamento
};
</script>

<style scoped>
.filters-wrapper {
  width: 100%;
}

/* barra principal */
.filter-bar {
  display: grid;
  grid-template-columns: 1fr auto 1fr auto 1fr;
  align-items: stretch;
  border: 1px solid #d9e0ea;
  border-radius: 10px;
  overflow: hidden;
  background: #fff;
}

/* segment */
.filter-segment {
  appearance: none;
  border: 0;
  background: transparent;
  width: 340px;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 12px;
  font-size: 14px;
  color: #333;
  justify-content: space-between;
  cursor: pointer;
}
.seg-label {
  font-weight: 600;
}
.divider {
  width: 1px;
  background: #d9e0ea;
}

/* dropdown */
.dropdown-card {
  background: #fff;
  border: 1px solid #e3e8f0;
  border-radius: 12px;
  padding: 12px;
  box-shadow: 0 8px 24px rgba(0,0,0,.08);
  min-width: 260px;
}

.dropdown-actions {
  display: flex;
  align-items: center;
  margin-top: 12px;
}

/* SIZES */
/* desktop: lista em coluna */
.size-grid {
  display: flex;
  gap: 6px;
  max-height: 260px;
  overflow-x: auto;
}
.size-chip {
  justify-content: center;
  width: 25%;
  text-transform: none;
  border-color: #cfe0f0 !important;
  font-weight: 600;
}

/* mobile: carrossel horizontal */
.size-grid--mobile {
  flex-direction: row;
  overflow-x: auto;
  overflow-y: hidden;
  max-height: none;
  padding-bottom: 6px;
  scroll-snap-type: x mandatory;
}
.size-grid--mobile .size-chip {
  flex: 0 0 auto;
  min-width: 56px;
  scroll-snap-align: center;
}

/* COLORS */
/* desktop: lista vertical */
.color-grid {
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-height: 260px;
  overflow-y: auto;
}

.color-item {
  position: relative;
  background: #fff;
  border: 1px solid #dfe7f2;
  border-radius: 10px;
  padding: 8px 10px;
  text-align: left;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 10px;
}

.swatch {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  display: inline-block;
  border: 3px solid #fff;
  box-shadow: 0 0 0 1px #dfe7f2;
}

.color-name {
  font-size: 13px;
  color: #333;
  text-transform: capitalize;
}

.ring {
  position: absolute;
  inset: 0;
  border: 2px solid #9ec5ff;
  border-radius: 10px;
  pointer-events: none;
}

/* mobile: carrossel horizontal de cores */
.color-grid--mobile {
  flex-direction: row;
  overflow-x: auto;
  overflow-y: hidden;
  max-height: none;
  padding-bottom: 6px;
  scroll-snap-type: x mandatory;
}
.color-grid--mobile .color-item {
  flex: 0 0 auto;
  min-width: 80px;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 8px 6px;
  scroll-snap-align: start;
}
.color-grid--mobile .color-name {
  font-size: 11px;
  margin-top: 4px;
}

/* responsive ajuste geral */
@media (max-width: 600px) {
  .filter-bar {
    grid-template-columns: 1fr auto 1fr auto 1fr;
  }
  .filter-segment {
    padding: 12px 14px;
    width: 200px;
    font-size: 15px;
  }
}
</style>