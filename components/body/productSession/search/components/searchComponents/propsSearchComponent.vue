<template>
  <div class="related-section">
      <v-row>
      <v-col sm="6" md="3" cols="6" xl="3" class="tes" v-for="item in list" :key="item.id">
        <product-card-one :data="item" />
      </v-col>
    </v-row>
    <next-page v-if="showNextPage"></next-page>
    <span>
      <!-- <empty-search></empty-search> -->
    </span>
  </div>
</template>

<script>
import ProductCardOne from "@/components/body/productSession/search/components/cards/productCardOne";
import nextPage from "@/components/body/productSession/search/components/searchComponents/components/nextPage";
import {
  baseApiUrl,
  catchError,
  storeId,
  itensPerPage,
} from "@/Settings/global";
import axios from "axios";
let defaultPath = "/ecommerce/search/";
import { mapState, mapActions, mapGetters } from "vuex";

export default {
  data: function () {
    return {
      list: [],
    };
  },
  components: {
    ProductCardOne,
    nextPage,
  },
  props: {
    product_id: {
      type: Number,
      required: false,
      default: null,
    },
    category_name: {
      type: String,
      required: false,
      default: null,
    },
    limit: {
      type: Number,
      required: false,
      default: 10,
    },
  },
  computed: {
        ...mapState("Product", [
      "product",])
  },
  methods: {
    defaultSearch(product_id, category_name, limit) {
      $nuxt.$nextTick(() => {
        $nuxt.$loading.start();
      });
      const payload = {
        product_id: product_id,
        category_name: this.product.category_name,
        limit: limit ? limit : itensPerPage,
        company_id: storeId,
      };

      axios
        .post(`${baseApiUrl}/ecommerce/search/related-products`, payload)
        .then((res) => {
          this.list = res.data.data;
        })
        .catch((e) => {
          catchError(e);
        })
        .finally(() => {
          $nuxt.$nextTick(() => {
            $nuxt.$loading.finish();
          });
        });
    },
  },
  mounted() {
    this.defaultSearch(this.product_id, this.category_name, this.limit);
    window.scrollTo(0, 0);
  },
};
</script>

<style scoped>
.related-section {
  max-width: 1200px;        /* largura do “miolo” */
  padding: 0 16px;          /* respiro lateral em telas menores */
}

.related-title {
  font-family: "Lexend", sans-serif;
  font-weight: 600;
  font-size: 22px;
  margin: 32px 0 24px 0;
}

.related-row {
  margin-left: -8px;
  margin-right: -8px;
}

.related-col {
  padding: 0 8px 32px 8px;
  display: flex;
  justify-content: center;  /* card fica centralizado na coluna */
}

/* Mobile: ainda 2 por linha, só ajusta respiro */
@media (max-width: 600px) {
  .related-section {
    padding: 0 12px;
  }

  .related-title {
    font-size: 18px;
    margin: 24px 0 16px 0;
  }

  .tes {
    padding: 0 ;
  }
}

/* Telas muito grandes: aumenta um pouco o container */
@media (min-width: 1440px) {
  .related-section {
    max-width: 1320px;
  }
}
</style>