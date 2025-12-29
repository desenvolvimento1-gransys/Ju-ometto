<template>
  <span>
    <div>
      <Loading v-if="deliverySpinner" />
    </div>

    <v-card flat>
      <v-container class="pa-0">
        <!-- TÍTULO -->
        <p class="frete-title">Frete:</p>

        <!-- CAMPO CEP -->
        <div class="frete-field">
          <v-text-field
            class="cep-input"
            flat
            solo
            hide-details
            clearable
            single-line
            :disabled="!product?.grid?.[0]"
            placeholder="Digite seu CEP"
            v-mask="'#####-###'"
            v-model="cep"
            @click:clear="cep = ''"
            @keydown.enter="cleanAndCalculate(cep)"
          >
            <template v-slot:append-outer>
              <a class="cep-help" @click="openCepHelp">Não sei o meu CEP</a>
            </template>
          </v-text-field>
        </div>

        <!-- RESULTADO FRETE (APENAS LAYOUT, SEM SELEÇÃO) -->
        <div v-if="isOpen" class="frete-results">
          <div
            v-for="item in deliveryConsult"
            :key="item.id"
            class="frete-option"
          >
            <div class="frete-option-row">
             

              <div class="frete-option-text">
                <p class="frete-main-line">
                  <span class="frete-type">
                    {{ item.type }}
                  </span>

                  <span class="frete-price">
                    R${{
                      parseFloat(item.price).toLocaleString('pt-BR', {
                        maximumFractionDigits: 2,
                        minimumFractionDigits: 2
                      })
                    }}
                  </span>
                </p>

                <p class="frete-sub-line">
                  Prazo {{ correctPlural(item.term).toLowerCase() }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </v-container>
    </v-card>
  </span>
</template>

<script>
import { mapState, mapActions } from 'vuex'
import Loading from '@/components/loading'

export default {
  components: { Loading },
  data () {
    return {
      cep: '',
      isOpen: false
    }
  },
  computed: {
    ...mapState('Product', ['product', 'deliverySpinner', 'deliveryConsult'])
  },
 watch: {
  deliveryConsult(val) {
    this.isOpen = Array.isArray(val) && val.length > 0
  },

  cep(val) {
    const clean = val.replace(/\D/g, '')

    if (!clean) {
      this.isOpen = false
      return
    }

    if (clean.length === 8) {
      this.cleanAndCalculate(clean)
    }
  }
},


  methods: {
    ...mapActions('Product', ['calculateProductDelivery']),
cleanAndCalculate(cep) {
  const res = cep.replace(/\D/g, '')
  if (res.length < 8) return

  this.calculateProductDelivery(res)
},


    correctPlural (term) {
      return term == 1 ? `${term} Dia` : `${term} Dias`
    },

    openCepHelp () {
      window.open('https://buscacepinter.correios.com.br/app/endereco/index.php', '_blank')
    }
  }
}
</script>

<style scoped>
/* título "Frete:" */
.frete-title {
  font-family: 'Poppins', sans-serif;
  font-weight: 700;
  font-size: 16px;
  margin: 0 0 6px 0;
  color: #111827;
}

/* wrapper campo CEP */
.frete-field {
  border-radius: 10px;
  position: relative;
  padding-bottom: 4px;
}

/* input com linha vermelha */
.cep-input >>> .v-input__slot,
.cep-input >>> .v-input__slot:before,
.cep-input >>> .v-input__slot:after {
  border: none !important;
  box-shadow: none !important;
  width: 100% !important;
  border-bottom: 2px solid #cc0000 !important;
}

.cep-input >>> .v-input__slot {
  background: transparent !important;
  padding: 0 !important;
  min-height: 32px !important;
}

.cep-input >>> input {
  font-family: 'Poppins', sans-serif;
  font-size: 14px;
  color: #111827;
}
.cep-input >>> input::placeholder {
  color: #9CA3AF;
  opacity: 1;
}

/* link "Não sei o meu CEP" */
.cep-help {
  font-family: 'Poppins', sans-serif;
  position: absolute !important;
  font-size: 13px;
  right: 40px;
  color: #cc0000;
  text-decoration: underline;
  cursor: pointer;
  white-space: nowrap;
}
.cep-help:hover {
  color: #a30000;
}

/* bloco com as opções de frete */
.frete-results {
  margin-top: 10px;
  border-radius: 10px;
  border: 1px solid #e5e7eb;
  background: #ffffff;
  padding: 8px 10px;
}

/* cada opção */
.frete-option {
  padding: 8px 0;
  border-bottom: 1px solid #f1f5f9;
}
.frete-option:last-child {
  border-bottom: none;
}

.frete-option-row {
  display: flex;
  align-items: flex-start;
  gap: 8px;
}

/* bolinha estilo radio, apenas visual */
.frete-radio {
  width: 16px;
  height: 16px;
  border-radius: 999px;
  border: 2px solid #cbd5f5;
  margin-top: 4px;
}

/* textos */
.frete-option-text {
  flex: 1;
}

.frete-main-line {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 0;
  font-family: 'Poppins', sans-serif;
  font-size: 14px;
  font-weight: 600;
  color: #111827;
}

.frete-type {
  text-transform: uppercase;
}

.frete-price {
  font-weight: 700;
}

.frete-sub-line {
  margin: 2px 0 0 0;
  font-family: 'Poppins', sans-serif;
  font-size: 12px;
  color: #6b7280;
}

/* responsivo básico */
@media (max-width: 600px) {
  .frete-main-line {
    font-size: 13px;
  }
  .frete-sub-line {
    font-size: 11px;
  }
}
</style>
