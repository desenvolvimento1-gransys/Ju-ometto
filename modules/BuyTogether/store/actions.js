import { baseApiUrl, catchError, storeId } from "@/Settings/global";
import axios from "axios";
import { s3Url } from "../../../Settings/global";

export const getByCart = function ({ commit }, { company_id, product_ids, limit = 16 }) {
  // Validação melhorada
  if (!company_id || !Array.isArray(product_ids) || product_ids.length === 0) {
    console.warn('getByCart: payload inválido', { company_id, product_ids, limit });
    return;
  }

  // CONVERSÃO SEGURA - filtra valores não numéricos
  const safeProductIds = product_ids
    .map(id => {
      const num = Number(id);
      return isNaN(num) ? null : num;
    })
    .filter(id => id !== null);

  if (safeProductIds.length === 0) {
    console.warn('getByCart: nenhum ID válido encontrado', product_ids);
    return;
  }

  const payload = {
    company_id: Number(storeId),
    product_ids: safeProductIds, // Usa os IDs já validados
    limit: Number(limit),
  };

  console.log('ACTIONS - getByCart - payload FINAL (validado)', payload);

  axios.post(`${baseApiUrl}/v2/ecommerce/cart/buy-together`, payload, {
    headers: { 'Content-Type': 'application/json' }
  })
  .then(res => {
    if (res.data) {
      const formattedData = res.data.map(item => ({
        ...item,
        imgUrlB: s3Url && item.product_image?.[0]?.img_name
          ? `${s3Url}/${item.product_image[0].img_name}300.jpg`
          : item.image_url || ''
      }));

      commit('SET_LIST', formattedData);
    }
  })
  .catch(e => {
    catchError(e.status || e.response?.status);
  });
};

const setGridIdAndAddItemInFastCart = function ({ state, getters }, amount) {
  // checkIfHaveRequiredAtributes()
  let gridData = state?.choseProduct?.grid;
  let gridId = null
  if (!amount) {
    amount = 1
  }
  if (!checkIfHaveRequiredAtributes()) {
    if (!getters.ordenateAvailablesSizes.includes(null) && !state.selectedSize) {
      alert(`* Selecione um Tamanho !!!`);
    }
    if (!state.selectedColor) {

      alert(`* Selecione uma Cor !!!`);
    }

    if (state.selectedColor && (getters.ordenateAvailablesSizes.includes(null) || state.selectedSize)) {
      gridId = gridData.filter(
        (el) =>
          el.size === state.selectedSize &&
          el.code_color === state.selectedColor
      );
      let send = { amount: amount, grid_id: gridId[0].id, price: state.choseProduct.price, product_id: state.choseProduct.id, product_name: state.choseProduct.name }
      $nuxt.$store.dispatch("Cart/addGridInStorage", send);
      $nuxt.$store.dispatch("Cart/setCartModal", false);

    }
  }
}

const getItemCart = function ({ commit, state }) {
  try {
    let cart = localStorage.getItem('cart');
    
    if (!cart) {
      commit('SET_CARTIDPRODUCT', []);
      return;
    }

    let cartJson;
    try {
      cartJson = JSON.parse(cart);
    } catch (e) {
      console.error('Erro ao parsear cart do localStorage:', e);
      commit('SET_CARTIDPRODUCT', []);
      return;
    }

    if (!Array.isArray(cartJson)) {
      commit('SET_CARTIDPRODUCT', []);
      return;
    }

    // CONVERSÃO SEGURA
    const cartIds = cartJson
      .map(item => {
        if (!item || typeof item !== 'object') return null;
        const id = Number(item.id);
        return isNaN(id) ? null : id;
      })
      .filter(id => id !== null);

    commit('SET_CARTIDPRODUCT', cartIds);
    console.log('IDs do cart (validados):', cartIds);
    
  } catch (error) {
    console.error('Erro em getItemCart:', error);
    commit('SET_CARTIDPRODUCT', []);
  }
}

const checkIfHaveRequiredAtributes = function () {
  let requiredEmpty = false
  if ($nuxt.$store.state.Layouts.config.atribute && $nuxt.$store.state.Layouts.config.atribute.show) {
    let atributeRequiredFields = $nuxt.$store.state.Layouts.config.atribute.atributes.filter((value) => value.required == true);
    atributeRequiredFields.map(function (elem) {
      var requiredField = ($nuxt.$store.state.Product.product.product_atribute.filter((value) => value.group_name == elem.atributeName))[0]
      if (requiredField !== undefined) {
        if (($nuxt.$store.state.Product.atributes.filter((value) => value.group_name == requiredField.group_name)).length == 0 && !requiredEmpty) {
          alert(`O campo ${requiredField.group_name} é requerido para este produto !!`)
          requiredEmpty = true
          // return false;
        }
      }
    });
  }

  return requiredEmpty
}

const setSelectedFastColor = function ({ commit, state, getters }, payload) {
  commit('SET_SELECTEDCOLOR', payload)
  selectImgAccodiingColor({ getters, state, commit })
  checkIfSizeSelectedIsAvailabe({ getters, state, commit })
}

const setSelectedFastSize = function ({ commit }, payload) {
  commit('SET_SELECTEDSIZE', payload)
}

const selectImgAccodiingColor = function ({ getters, state, commit }) {
  let response = state.choseProduct.product_image.filter(
    (el) => el.color === getters.selectedColorName
  );
  if (response[0]) {
    commit('SET_SELECTEDIMG', response[0].img_name)
  }
}

const checkIfSizeSelectedIsAvailabe = function ({ getters, state, commit }) {
  if (!getters.enabledSizes.includes(state.selectedSize)) {
    commit('SET_SELECTEDSIZE', null)
  }
}

const setSelectedFastImg = function ({ commit }, payload) {
  commit('SET_SELECTEDIMG', payload)
}
const setChoseProduct = function ({commit}, payload) {
  commit('SET_CHOSEPRODUCT', payload)
}

const openFastModal = function ({ commit }) {
    commit("SET_FAST_MODAL_CART", true);
  }
 const closeFastModal = function ({ commit }) {
    commit("SET_FAST_MODAL_CART", false);
  }




export default {
  getByCart,
  setGridIdAndAddItemInFastCart,
  setSelectedFastImg,
  setSelectedFastColor,
  setSelectedFastSize,
  closeFastModal,
  openFastModal,
  setChoseProduct,
  getItemCart
}
