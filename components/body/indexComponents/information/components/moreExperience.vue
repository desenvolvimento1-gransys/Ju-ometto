<template>
  <v-container class="mt-15 px-4">
    <v-row align="center" >
      <!-- Left side - Product showcase -->
      <v-col cols="12" md="6" align="center" class="d-none d-md-block">
        <v-img
          src="https://i.ibb.co/cXs3SPR2/Screenshot-2025-09-22-at-23-12-29-3-Instagram.png"
          :alt="productData.bag.alt"
          style="border-radius: 10px;"
          contain
        >
          <template v-slot:placeholder>
            <v-row class="fill-height ma-0" align="center" justify="center">
              <v-progress-circular indeterminate color="primary"></v-progress-circular>
            </v-row>
          </template>
        </v-img>
      </v-col>

      <!-- Right side - Content -->
        <v-col cols="12" md="6" align="left">
          <!-- Título principal -->
          <h2 class="brand-title d-flex align-start">{{ content.title }}</h2>
          <p class="brand-description">{{ content.description }}</p>
          <!-- Grupo de botões WhatsApp -->
          <div class="whatsapp-buttons-container pt-0">
            
            <div class="whatsapp-buttons-grid">
        <v-img
          src="https://i.ibb.co/cXs3SPR2/Screenshot-2025-09-22-at-23-12-29-3-Instagram.png"
          :alt="productData.bag.alt"
          class="d-block d-md-none"
          style="border-radius: 10px;"
          contain
        >
          <template v-slot:placeholder>
            <v-row class="fill-height ma-0" align="center" justify="center">
              <v-progress-circular indeterminate color="primary"></v-progress-circular>
            </v-row>
          </template>
        </v-img>
              
              <v-btn
                color="primary"
                :href="content.vendedores.link" 
                target="_blank"
                class="whatsapp-btn vendor-btn"
                large
              >
                <v-icon left>mdi-whatsapp</v-icon>
                Vendedor 1
              </v-btn>
              <v-btn
                color="primary"
                :href="content.vendedores.link" 
                target="_blank"
                class="whatsapp-btn vendor-btn"
                large
              >
                <v-icon left>mdi-whatsapp</v-icon>
                Vendedor 2
              </v-btn>
              <v-btn
                color="success"
                :href="content.whatsappGroup.link" 
                target="_blank"
                class="whatsapp-btn group-btn"
                large
              >
                <v-icon left>mdi-whatsapp</v-icon>
                {{ content.whatsappGroup.title }}
              </v-btn>
            </div>
            
            <p class="whatsapp-description">
              {{ content.whatsappGroup.description }}
            </p>
          </div>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  name: 'BrandShowcase',
  props: {
    customContent: {
      type: Object,
      default: () => ({})
    },
    customProducts: {
      type: Object,
      default: () => ({})
    }
  },
  data() {
    return {
      defaultContent: {
        title: 'Ju Ometto',
        description: 'Na Ju Ometto, acreditamos que a moda não é apenas sobre roupas, mas sim uma forma de expressão autêntica, uma história contada pelo seu estilo único. Oferecemos qualidade, conforto e designs que refletem sua personalidade.',
        buttonText: 'CONHEÇA A Ju Ometto',
        buttonLink: '/quem-somos',
        whatsappGroup: {
          title: 'Entre no nosso Grupo!',
          description: 'Fique por dentro das nossas promoções exclusivas e novidades em primeira mão.',
          link: 'https://chat.whatsapp.com/KgWGfD4e3Gz6lRbpbiZMT4',
          buttonText: 'Acessar Grupo'
        },
        vendedores: {
          title: 'Converse com nossos Vendedores!',
          description: 'Tire suas dúvidas, peça recomendações e negocie diretamente pelo WhatsApp.',
          link: 'https://wa.me/5519993179529',
          link2:'https://wa.me/5519992362390',
          buttonText: 'Falar com Vendedor'
        }
      },
      defaultProducts: {
        bag: {
          image: 'https://i.ibb.co/cXs3SPR2/Screenshot-2025-09-22-at-23-12-29-3-Instagram.png',
          alt: 'Sacola Ju Ometto CALÇADOS'
        },
        shirt: {
          image: 'https://i.ibb.co/cXs3SPR2/Screenshot-2025-09-22-at-23-12-29-3-Instagram.png',
          alt: 'Camiseta Ju Ometto'
        },
        tag: {
          image: 'https://i.ibb.co/cXs3SPR2/Screenshot-2025-09-22-at-23-12-29-3-Instagram.png',
          alt: 'Etiqueta da marca'
        }
      }
    }
  },
  computed: {
    content() {
      return { ...this.defaultContent, ...this.customContent };
    },
    productData() {
      return { ...this.defaultProducts, ...this.customProducts };
    }
  },
  methods: {
    handleCtaClick() {
      this.$emit('cta-click', {
        action: 'brand_cta_click',
        label: this.content.buttonText
      });
      
      // Analytics tracking
      if (window.gtag) {
        window.gtag('event', 'click', {
          event_category: 'Brand Showcase',
          event_label: 'CTA Button',
          value: 1
        });
      }
    }
  }
}
</script>

<style scoped>
:root {
  --primary-color: #2c3e50;
  --secondary-color: #e74c3c;
  --accent-color: #3498db;
  --light-bg: #f8f9fa;
  --text-dark: #2c3e50;
  --text-light: #7f8c8d;
  --shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  --shadow-hover: 0 8px 30px rgba(0, 0, 0, 0.12);
  --whatsapp-green: #25D366;
  --whatsapp-green-dark: #128C7E;
}

/* ==============================
   TÍTULOS E TEXTO
   ============================== */
.brand-title {
  font-family: "Poppins", sans-serif;
  font-size: 2.8rem;
  font-weight: 700;
  color: var(--text-dark);
  margin-bottom: 24px;
  line-height: 1.2;
  letter-spacing: 1px;
  position: relative;
}
.brand-title::after {
  content: '';
  position: absolute;
  bottom: -10px;
  left: 0;
  width: 80px;
  height: 4px;
  background: linear-gradient(to right, var(--secondary-color), var(--accent-color));
  border-radius: 2px;
}
.brand-description {
  font-family: "Poppins", sans-serif;
  font-size: 1.1rem;
  font-weight: 400;
  color: var(--text-light);
  line-height: 1.7;
  text-align: left !important;
  margin-bottom: 40px;
}

/* ==============================
   BOTÕES WHATSAPP
   ============================== */
.whatsapp-buttons-container {
  background: white;
  border-radius: 16px;
  box-shadow: var(--shadow);
  transition: all 0.3s ease;
  border-left: 4px solid var(--whatsapp-green);
  padding: 20px;
}
.whatsapp-buttons-container:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-hover);
}

/* GRID DOS BOTÕES */
.whatsapp-buttons-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 14px;
  margin-bottom: 16px;
}
@media (min-width: 960px) {
  .whatsapp-buttons-grid {
    grid-template-columns: 1fr 1fr;
    gap: 16px;
  }
  
}

/* BASE DO BOTÃO */
.whatsapp-btn {
  border-radius: 999px !important;
  text-transform: none !important;
  font-weight: 600 !important;
  font-size: 0.95rem !important;
  letter-spacing: .3px !important;
  padding: 14px 20px !important;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all .2s ease;
  width: 100%;
}
.whatsapp-btn .v-icon {
  font-size: 20px !important;
  margin-right: 8px;
}

/* CTA PRINCIPAL - GRUPO */
.group-btn {
  background: rgba(0, 128, 0, 0.721) !important;
  color: white !important;
  grid-column: 1 / -1; /* ocupa duas colunas em telas médias+ */
}
.group-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(37, 211, 102, 0.4);
}
.group-btn:focus {
  box-shadow: 0 0 0 3px rgba(37, 211, 102, 0.35);
}

/* BOTÕES VENDEDORES E SECUNDÁRIOS */
.vendor-btn {
  background: rgba(0, 128, 0, 0.721) !important;
  color: white !important;
  border: 2px solid var(--primary-color) !important;
}
.vendor-btn:hover {
  background: rgba(0, 128, 0, 0.721) !important;
  color: white !important;
  transform: translateY(-2px);
}
.vendor-btn:focus {
  box-shadow: 0 0 0 3px rgba(44, 62, 80, 0.2);
}

/* DESCRIÇÃO ABAIXO DOS BOTÕES */
.whatsapp-description {
  font-size: 0.9rem;
  color: var(--text-dark);
  text-align: center;
  margin: 0;
  line-height: 1.5;
}

/* ==============================
   RESPONSIVIDADE
   ============================== */
@media (max-width: 1264px) {
  .brand-title { font-size: 2.5rem; }
}
@media (max-width: 960px) {
  .brand-title { font-size: 2.2rem; text-align: center; }
  .brand-title::after { left: 50%; transform: translateX(-50%); }
  .brand-description { font-size: 1rem; text-align: center; }
  .whatsapp-buttons-grid { grid-template-columns: 1fr; gap: 12px; }
  .whatsapp-buttons-container{
    padding: 0px !important;
    margin: 0px;
  }
}
@media (max-width: 600px) {
  .brand-title { font-size: 1.8rem; }
  .brand-description { font-size: 0.95rem; }
  .whatsapp-btn { padding: 12px 16px !important; font-size: 0.85rem; }
}

/* ==============================
   ANIMAÇÕES
   ============================== */
.whatsapp-buttons-container,
.brand-title,
.brand-description {
  animation: fadeInUp 0.6s ease forwards;
  opacity: 0;
}
.brand-title { animation-delay: 0.2s; }
.brand-description { animation-delay: 0.4s; }
.whatsapp-buttons-container { animation-delay: 0.6s; }

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}

</style>