<template>
  <v-card
    class="promo-card"
    flat
    translate="no"
    :style="bgStyle"
    @click="gotoRoute(promo.route)"
  >
    <div class="promo-overlay">
      <div class="promo-title">
        {{ promo.title }}
      </div>
      <div class="promo-subtitle">
        {{ promo.subtitle }}
      </div>
    </div>
  </v-card>
</template>

<script>
export default {
  name: "PromoHighlightCard",
  props: {
    promo: {
      type: Object,
      required: true,
      // { title, subtitle, image, route }
    },
  },
  computed: {
    bgStyle() {
      return {
        backgroundImage: `url(${this.promo.image})`,
      };
    },
  },
  methods: {
    gotoRoute(route) {
      if (!route) return;
      this.$router.push(route);
    },
  },
};
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Lexend:wght@300;400;500;600;700&display=swap');

.promo-card {
  width: 100%;
  height: 500px;
  margin: 0 10px;
  border-radius: 12px;
  background-size: cover;
  background-position: center;
  overflow: hidden;
  margin-top: 12px;
  cursor: pointer;
}

.promo-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(0, 0, 0, 0.15) 0%,
    rgba(0, 0, 0, 0.7) 100%
  );
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 16px;
}

.promo-title {
  color: #ffffff;
  font-weight: 900;
  font-family: 'Lexend', 'sans-serif' !important;
  font-size: 34px !important;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.promo-subtitle {
  color: #ffffff;
  font-weight: 600;
  font-size: 0.9rem;
  margin-top: 8px;
}

@media (max-width: 780px) {
  .promo-card {
    height: 310px;
    margin: 0 10px;
    margin-top: 0;
  }
  .promo-title{
    font-size: 24px !important;
  }
}
</style>
