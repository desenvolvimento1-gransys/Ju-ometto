const SET_LIST = (state, obj) => {
    state.list = obj
}

const SET_PRODIMAGE = (state, obj) => {
    state.prodImage = obj
}

const SET_SELECTEDIMG = (state, obj) => {
    state.selectedImg = obj
}

const SET_CARTIDPRODUCT = (state, obj) => {
  state.cartIdPrducts = obj
}


const SET_CHOSEPRODUCT = (state, obj) => {
    state.choseProduct = obj
}

const SET_FAST_MODAL_CART = (state, obj) =>{
    state.fastModalCart = obj;
  }

  const SET_SELECTEDCOLOR = (state, obj) => {
    state.selectedColor = obj
}

const SET_SELECTEDSIZE = (state, obj) => {
    state.selectedSize = obj
}

const SET_ATRIBUTES = (state, obj) => {
    state.atributes = obj
}


export default {
    SET_LIST,
    SET_PRODIMAGE,
    SET_FAST_MODAL_CART,
    SET_SELECTEDCOLOR,
    SET_SELECTEDSIZE,
    SET_ATRIBUTES,
    SET_CHOSEPRODUCT,
    SET_SELECTEDIMG,
    SET_CARTIDPRODUCT
}
