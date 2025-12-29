import { s3Url } from "@/Settings/global";
import $store from '~/store'


const selectedUrlImg = function (state) {
    let hqimg;
    if (state.selectedImg) {
        hqimg = `${s3Url + state.selectedImg}1000.jpg`;
    } else {
        hqimg = $nuxt.$store.state.Layouts.layout.productPage.placeholder;
    }
    return {
        highQuality: hqimg,
        lowQuality: `${s3Url + state.selectedImg}300.jpg`
    }
}



const availablesImgs = function (state) {
    if (state.choseProduct.product_image) {

        let response = state.choseProduct.product_image.map(function (item) {
            return {

                'url300px': `${s3Url + item.img_name}300.jpg`,
                'url1000px': `${s3Url + item.img_name}1000.jpg`,
                'name': item.img_name
            }
        })
        return response
    }
}

const availablesCodeColors = function (state) {

    // console.log(state.choseProduct)
    if (state.choseProduct.grid.length > 0) {
        let colors = state.choseProduct.grid.map((a) => a.code_color);
        return colors.filter(function (a, b) {
            return colors.indexOf(a) === b;
        });
    } else {
        return [];
    }
}

const ordenateAvailablesSizes = function (state) {
    if (state.choseProduct.grid.length > 0) {
        let totalSizes = Object.keys($nuxt.$store.state.Layouts.config.ordenationSizes).map(
            (i) => $nuxt.$store.state.Layouts.config.ordenationSizes[i]
        );

        let toRemove = state.choseProduct.grid;
        let sizes = toRemove.map((a) => a.size);
        let returnedSizes = sizes.filter(function (a, b) {
            return sizes.indexOf(a) === b;
        });

        returnedSizes = addEnabledSizes(returnedSizes)

        let ordenatedSizes = [];
        for (let i = 0; i < totalSizes.length; i++) {
            if (returnedSizes.includes(totalSizes[i].name)) {
                ordenatedSizes.push(totalSizes[i].name);
            }
        }

        if (ordenatedSizes.length == returnedSizes.length) {
            return ordenatedSizes;
        } else {
            return returnedSizes;
        }
    } else {
        return [];
    }
}

const enabledSizes = function (state) {
    let toChange = state.choseProduct.grid;
    return toChange
        .filter((i) => (i.code_color == state.selectedColor && i.balance > 0))
        .map((a) => a.size);
}

const enabledColors = function (state) {
    let toChange = state.choseProduct.grid;
    return toChange
        .filter((i) => (i.balance > 0))
        .map((a) => a.code_color);
}

const selectedColorName = function (state) {
    let selectedColor = state.choseProduct.grid.filter(function (a) {
        return a.code_color === state.selectedColor;
    });

    return (selectedColor.map((a) => a.color))[0];
}

//Private
// Private
const addEnabledSizes = function (value) {
  // Normaliza "value" para array de strings não nulas e não vazias
  const arr = Array.isArray(value)
    ? value.filter(v => v !== null && v !== undefined && String(v).trim() !== '')
    : (value === null || value === undefined || String(value).trim() === '')
      ? []
      : [String(value)];

  // Se não tem nada para processar, devolve como veio
  if (arr.length === 0) return value;

  // Primeiro item como string padronizada
  const firstRaw = arr[0];
  const firstStr = String(firstRaw).trim();
  const firstUpper = firstStr.toUpperCase();

  // Se a flag global não está ligada, não inventa moda
  const extraOn = !!($nuxt?.$store?.state?.Layouts?.config?.addExtraSizesInProductPage);
  if (!extraOn) return arr;

  // Se for "U" (único) ou "N/A", não mexe
  if (firstUpper === 'U' || firstUpper === 'N/A') {
    return arr;
  }

  // Só letras? então trata como PMG etc. Senão, trata como numérico
  const onlyLetters = /^[A-Z]+$/.test(firstUpper);

  try {
    return onlyLetters ? addPMGinSizes(arr) : addNumbersInSizes(arr);
  } catch (e) {
    // Se os helpers derem ruim, não derruba a página
    // e devolve o original. Já basta de drama.
    // console.warn('addEnabledSizes fallback:', e);
    return arr;
  }
};


const addNumbersInSizes = function (value) {
    let data = value;
    if (!(Math.max(...value) < 30)) {
        if (!value.includes("36")) {
            data.push("36");
        }
        if (!value.includes("38")) {
            data.push("38");
        }
        if (!value.includes("40")) {
            data.push("40");
        }
        if (!value.includes("42")) {
            data.push("42");
        }
    }

    return data;
}

const addPMGinSizes = function (value) {
    let data = value;
    console.log(value.includes("P"));
    if (!value.includes("p") && !value.includes("P")) {
        data.push("p");
    }
    if (!value.includes("m") && !value.includes("M")) {
        data.push("m");
    }
    if (!value.includes("g") && !value.includes("G")) {
        data.push("g");
    }

    return data;
}






export default {
    selectedUrlImg,
    availablesImgs,
    availablesCodeColors,
    ordenateAvailablesSizes,
    enabledSizes,
    selectedColorName,
    enabledColors
}
