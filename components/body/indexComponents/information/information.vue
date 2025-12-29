<template>
  <information-one v-if="!$vuetify.breakpoint.smAndDown" class="d-md-block"  />
  <MobileIformationTwo v-else  class="d-md-none d-sm-block" />
  
</template>

<script>
import InformationOne from "@/components/body/indexComponents/information/components/informationOne";
import { mapState } from "vuex";
import MobileIformationTwo from "./components/mobileIformationTwo.vue";

export default {
  computed: {
    ...mapState("Layouts", ["layout"]),
  },
  components: {
    InformationOne,
    MobileIformationTwo
  },
};
</script>

<style>
</style>