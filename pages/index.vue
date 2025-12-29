<template>
  <span class=" " translate="no">
  <SearchBarVue v-show="!spinner"/>
    <carousel v-show="!spinner" />

    <information v-show="!spinner" />
    
    <!-- <Carousel2 v-show="!spinner" /> -->
    
    
    <ProductCarousel v-show="!spinner" />
    <ProductCarousel2 v-show="!spinner" />
    <ProductCarousel3 v-show="!spinner" />
    
    <!-- <div class="curved-background">
      <search v-show="!spinner" />
    </div> -->
    <!-- <Carousel3 v-show="!spinner" /> -->


    <categories v-show="!spinner" />
    <!-- <MoreExperience /> -->
    <!-- <InformationThree v-show="!spinner"/> -->
    <!-- <search v-show="!spinner" /> -->
    <customer-comments v-show="!spinner" />
  </span>
</template>

<script>
import Carousel from "@/components/body/indexComponents/carousel/carousel";
import Information from "@/components/body/indexComponents/information/information";
import Categories from "@/components/body/indexComponents/categorySession/categories";
import Search from "@/components/body/productSession/search/indexSearch";
import Carousel3 from "../components/body/indexComponents/carousel/components/carousel3.vue";
import CustomerComments from "@/components/utils/customerComment";
import Carousel2 from "../components/body/indexComponents/carousel/components/carousel2.vue";
import { mapState } from "vuex";
import MoreExperience from "../components/body/indexComponents/information/components/moreExperience.vue";
import ProductCarousel from "../components/body/productSession/productScreen/ProductCarousel.vue";
import ProductCarousel3 from "../components/body/productSession/productScreen/ProductCarousel3.vue";
import ProductCarousel2 from "../components/body/productSession/productScreen/ProductCarousel2 .vue";
import SearchBarVue from "../components/body/productSession/search/components/SearchBar.vue.vue";
import InformationThree from "../components/body/indexComponents/information/components/informationThree.vue";


export default {
  computed: {
    ...mapState("Utils", ["spinner"]),
  },
  components: {
    Carousel,
    Carousel2,
    ProductCarousel,
    ProductCarousel2,
    SearchBarVue,
    ProductCarousel3,
    Carousel3,
    Information,
    MoreExperience,
    Categories,
    Search,
    CustomerComments,
    InformationThree
  },
};
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Lexend:wght@300;400;500;600;700&display=swap');

.curved-background {
  background: #ffffff;
  /* Cor de fundo para o exemplo */
  margin-bottom: 4em;
  /* Espaçamento entre os componentes */
  width: 100%;
  height: auto;
  /* Altura ajustada conforme necessário */
  overflow: hidden;
  display: flex;
  
  align-items: center;
  justify-content: center;
}

.curved-background2 {
  background: #5c4436;
  /* Cor de fundo para o exemplo */
  margin-bottom: 4em;
  /* Espaçamento entre os componentes */
  width: 100%;
  height: auto;
  /* Altura ajustada conforme necessário */
  overflow: hidden;

  /* Curvaturas na parte superior e inferior */

  /* Curvaturas invertidas */

  border-top-left-radius: 100% 100px;
  /* Curvatura invertida na parte inferior esquerda */
  border-top-right-radius: 100% 100px;
  /* Curvatura invertida na parte inferior direita */

  display: flex;
  align-items: center;
  justify-content: center;
}

.gs-mw {
  width: 90vw;
  max-width: 1400px;
  margin: 0 auto;
  /* Centraliza horizontalmente */
  display: flex;
  flex-direction: column;
  /* 🔹 Agora fica um embaixo do outro */
  align-items: center;
  /* Centraliza o conteúdo no meio */
}

.banner-style {
  height: auto;
  /* Altura ajustada conforme necessário */

}
</style>
