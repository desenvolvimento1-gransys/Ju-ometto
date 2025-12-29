import { f } from "vue-image-magnifier";

let mainColor = "#fff";
let textColor = "#000"
// Cor Secundária do Site
let secondaryColor = "#fff";
let thirdColor = "#0098DA";
let fourthColor = "#00A859";
let inputColor = "black";
let iconColor = "#43310e";
let confirmColor = "#66bb6a";
let cancelColor = "#e57373";
let errorColor = "red";
let defaultGold = "#d2ad6d";
const lightTextColor = 'white';

let merchantInfo = {
  // Nome do ecommerce para direitos autorais
  companyName: "Ju Ometto",
  // Cnpj do ecommerce para direitos autorais
  cnpj: "62.520.330/0001-65",
  // Número Whatsapp ecommerce
  whatsappNumber: "(19) 99842-9606",

  // Número Telefone ecommerce
  phone: " (19) 99842-9606",
  // Email ecommerce
  email: "...@...",
  // Endereço ecommerce *se houver
  address: "...",
  // Horário de Funcionamento ecommerce
  workingHours: "Segunda a Sexta Das 10:00 às 17:00",
  // Endereço ecommerce
  location: "...",
  installment: 6,

  // Link Facebook ecommerce
  facebook:
    "",
  // Link Instagram ecommerce
  instagram: "https://www.instagram.com/juometto_moda/",

  //Frase
  Security: "100% Seguro",

  get emailLink() {
    return `mailto:${this.email}`;
  },

  get copyright() {
    return `Copyright ${this.companyName} - CNPJ ${this.cnpj}`;
  },
  get security() {
    return Security;
  },
  get whatsappLink() {
    return `https://api.whatsapp.com/send?phone=${"55" +
      this.whatsappNumber.replace(/[^0-9]/g, "")}`;
  },
};
// Muda logo do topo
let logo =
  "/LogoClo.png";
// Muda logo do footer
let logoAlt = logo;

export default () => ({
  config: {
    clearSale: {
      active: false,
      seu_app: "xqtrsu2ljphavd968awc",
    },
    pixel: true,
    api_conversion: false,
    pixel_id: null,
    api_conversion_access_token: null,
    google_analytics_4: null,
    addExtraSizesInProductPage: false,
    FreightCart: false,
    minimumValueFretch: 200,
    addBackToTop: true,
    addCustomerComment: false, //Adiciona os depoimentos no layout
    checkoutMode: "V2",

    atribute: {
      show: false,
      atributes: [
        {
          atributeName: "Aro Feminino",
          labelName: "Aro Feminino",
          type: "overflow-btn",
          typeable: false,
          required: true,
        },
        {
          atributeName: "Aro Masculino",
          labelName: "Aro Masculino",
          type: "overflow-btn",
          typeable: false,
          required: true,
        },
        {
          atributeName: "Gravacao Feminina",
          labelName: "Gravação Feminina",
          typeable: true,
          required: true,
        },
        {
          atributeName: "Gravacao Masculina",
          labelName: "Gravação Masculina",
          typeable: true,
          required: true,
        },
        {
          atributeName: "Bordado",
          labelName: "Bordado",
          type: "autocomplete",
          typeable: false,
          required: false,
        },
        {
          atributeName: "Turbante",
          labelName: "Turbante",
          type: "autocomplete",
          typeable: false,
          required: false,
        },
      ],
    },
    apiVersion: {
      deliveryCheck: "V2",
      createBuy: "V2",
      finishPayment: "V2",
    },
    installmentRule: {
      minimumInstallmentValue: 30,
      minimumInstallmentTimes: 1,
      maximumInstallmentTimes: merchantInfo.installment,
    },
    qtdProductsForDiscount: 1,
    progressiveDiscount: false,

    storeName: "Mini Kids",
    externalSites: {
      correios:
        "https://buscacepinter.correios.com.br/app/endereco/index.php?t",
    },

    supportText:
      "* Caso algum dado esteja incorreto, envie um email com a cópia do documento (cpf/ cnpj) para:",
    supportEmail: merchantInfo.email,

    productWithoutStockPhrase: "Esgotado",
    product: {
      showBrandInProductPage: true,
      showBrandInFirstPage: false, //Inactive in this layout
      selectSizeIfOnlyOne: true,
      showColorIfNA: false,
      showSizeIfNA: false,
      showColorIfOnlyOne: true,
      showSizeIfOnlyOne: true,
    },
    search: {
      filters: true,
      showSizeFilter: true,
      showColorFilter: true,
    },
    delivery: {
      withdrawlText: `Retirada de ${merchantInfo.workingHours}`,
    },
    showModalInClickCartIcon: true,
    genderList: [
      { value: "m", name: "Masculino" },
      { value: "f", name: "Feminino" },
      { value: "o", name: "Outro" },
    ],
    ordenationSizes: [
      { name: "p" },
      { name: "m" },
      { name: "g" },
      { name: "gg" },
      { name: "xg" },
      { name: "g1" },
      { name: "g2" },
      { name: "g3" },
      { name: "g4" },

      { name: "1" },
      { name: "2" },
      { name: "3" },
      { name: "4" },
      { name: "5" },
      { name: "6" },
      { name: "7" },
      { name: "8" },
      { name: "9" },
      { name: "10" },
      { name: "12" },
      { name: "13" },
      { name: "14" },
      { name: "15" },
      { name: "16" },
      { name: "17" },
      { name: "18" },
      { name: "19" },
      { name: "20" },
      { name: "21" },
      { name: "22" },
      { name: "23" },
      { name: "24" },
      { name: "25" },
      { name: "26" },
      { name: "27" },
      { name: "28" },
      { name: "29" },
      { name: "30" },
      { name: "31" },
      { name: "32" },
      { name: "33" },
      { name: "34" },
      { name: "35" },
      { name: "36" },
      { name: "37" },
      { name: "38" },
      { name: "39" },
      { name: "40" },
      { name: "41" },
      { name: "42" },
      { name: "43" },
      { name: "44" },
      { name: "45" },
      { name: "46" },
      { name: "47" },
      { name: "48" },
      { name: "49" },
      { name: "50" },
      { name: "52" },
      { name: "54" },
      { name: "56" },
    ],
    paymentCard: {
      urlLogo: logoAlt,
    },
    paymentMethods: {
      creditCard: true,
      pix: true,
    },
    pixKeys: {
      keys: merchantInfo.cnpj,
    },
  },
  fobOptions: {
    addFreightByTheBuyerInDefaultDeskScreen: false, //Escolhe se quer adicionar os campos de texto FOB no componente DefaulScreen(Desk e Mob)
    addFreightFOBinCartDefault: false, //Escolhe se irá selecionar as mensagens no componente cartDefault
    addFreightByTheBuyeinDelivery: false, //Seta irá aparecer no component delivery
    addTextFobinDelivery: "true", //Seta a mensagem que irá aparecer em no component delivery
    buttonFreightByTheBuyerDelivery: false, //Escolhe se terá o botão com o link do wpp no componente delivery
    AddtextFreightByFOBinDelivery: false, //Add o texto com a msg no componente delivery
    addFreightFOBinOrderResume: false,
    buttonFreightByTheBuyer: false, //Escolhe se terá o botão com o link do wpp
    textButtonFreightByTheBuyer: "Consulte um representante", //Seta o texto do botão
    textButtonFreightByTheBuyerCartDefault: "FOB",
    linkButtonFob: false,
    AddtextFreightByFOB: false, //Add o texto com a msg
    AddtextFreightByFOBinCartDefault: false,
    textFreightByFOB: "TEXTO PARA FRETE POR CONTA DO COMPRADOR", //Muda o texto
  },
  layout: {
    modals:{
      modaLogin:{
        // Global-ish
        fontFamily: { fontFamily: "'Lexend', sans-serif" },

        // Header
        dialogHeader: { background: mainColor, height: '92px', position: 'relative', borderBottom: '1px solid grey' },
        elevateLogo: { border: '4px solid #ffffff', background: '#ffffff', marginTop: '46px' },

        // Título
        title: { margin: 0, fontWeight: 800, fontSize: '20px', color: textColor, fontFamily: "'Lexend', sans-serif" },

        // Field (base + variações)
        field: {
          display: 'flex',
          alignItems: 'center',
          border: '1px solid #cfd6e4',
          borderRadius: '10px',
          minHeight: '50px',
          padding: '0 12px',
          background: '#fff'
        },
        fieldFocused: { borderColor: '#7E100B', boxShadow: '0 0 0 2px rgba(126,16,11,0.12)' },
        fieldIcon: { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '28px', marginRight: '8px', color: '#5f6b7a' },
        fieldInput: { flex: 1, border: 0, outline: 'none', background: 'transparent', fontSize: '14px', lineHeight: 1.4, height: '48px', fontFamily: "'Lexend', sans-serif" },
        fieldInputPlaceholder: { color: '#7b8794' },
        fieldAppend: {
          background: 'transparent', border: 0, padding: 0, marginLeft: '8px',
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#5f6b7a'
        },
        fieldGap: { marginTop: '12px' }, // equivale a ".field + .field"

        // Botões (base + variantes)
        btnBase: { width: '100%', height: '50px', borderRadius: '8px', fontWeight: 700, border: 0, cursor: 'pointer' },
        btnPrimary: { background: '#1ABC64', color: '#fff' },
        btnSecondary: { background: '#CFD8DC', color: '#263238' },

        // Textos auxiliares
        haveAccount: { color: '#6c6c6c', textDecoration: 'underline', fontSize: '14px' },
        forgot: { color: '#b13030', fontSize: '13px', textDecoration: 'underline' },
        textSuccess: { color: '#1b8f4d' },
        textError: { color: '#b13030' },

        // Spacers
        mt3: { marginTop: '12px' },
        mt4: { marginTop: '16px' },
        mt5: { marginTop: '20px' },
      }
    },
    initLoader: {
      active: false,

      style: {
        "background-color": secondaryColor,
        width: "100%",
        height: "100%",
      },

      logo: {
        width: "15%",
        height: "15%",

        style: {},
        src: logoAlt,
      },
      loadingText: {
        style: {
          color: mainColor,
        },
      },
    },
    containerDefault: {},
    default: {
      app: {
        // 'font-family': "'Fjalla One', sans-serif",
        //'font-weight': '400',
        "font-family": "'Montserrat', sans-serif",
        "background-color": "white",
        width: "auto !important",
      },
       nuxtDivStyle: {
        "min-height": "400px",
        
      }
    },
    topBar: {
      main: {
        "font-family": "'Montserrat', sans-serif",
        "background-color": '#fff',
        'padding': '5px 35px 5px 35px',
        
      },
      phone: {
        cols: 12,
        sm: 4,
        alignSelf: "center",

        disabled: false,

        label: "Telefone (c/ DDD) *",
        color: inputColor,
        style: {
          color: "grey",
        },
        class: "",

        errorMessage: "",
      },
      logoUrl: logo,
      sizes: {
        "max-width": "1130px !important;",
        "align-items": "center",
        margin: "auto",
      },
      icons: {
        color: "#000",
        "font-size": "30px",
        width: "auto",
        justifyContent: "start",
        align: "start",
        "font-weight": "400",
        minWidth: "25px", // Propriedade 'min-width' em camelCase
      },
      iconsText: {
        color: "#000",
        "font-size": "14px",
        "font-family": "'Montserrat', sans-serif",
        justifyContent: "flex-end",
        width: "100%",
        marginLeft: "center",
      },
      cartIcon: {
        class: "mdi mdi-cart cart-icon",
        style: {
          color: "black",
          "font-size": "27px",
          "align-items": "center",
          "text-align": "center",
        },
      },
      cartText: {
        color: "black",
        "font-size": "16px",
      },
      topBarLogoImg: {
        height: "100px ",
        width: "auto",
        align: "center",
      },
      topBarBorder: {
        "background-color": "#f5e9e6" /* Fundo marrom escuro */,
        width: "auto%" /* Largura do elemento */,
        height: "40px" /* Aumentei a altura para melhor visibilidade */,
        display:
          "flex" /* Garantir que o conteúdo seja alinhado corretamente */,
        "align-items": "center" /* Alinhamento vertical dos elementos */,
        "justify-content":
          "space-between" /* Distribui os elementos com espaço entre eles */,
     
        padding: "0 20px" /* Espaçamento interno (padding) */,
        "margin-top": "-10px",
        transition:
          "background-color 0.3s ease, box-shadow 0.3s ease" /* Transições suaves */,
      },
      topBarBorderMobile: {
        "background-color": "#fac831" /* Fundo marrom escuro */,
        width: "auto%" /* Largura do elemento */,
        height: "50px" /* Aumentei a altura para melhor visibilidade */,
        display:
          "flex" /* Garantir que o conteúdo seja alinhado corretamente */,
        "align-items": "center" /* Alinhamento vertical dos elementos */,
        "justify-content":
          "space-between" /* Distribui os elementos com espaço entre eles */,
        "box-shadow":
          "0 4px 6px rgba(0, 0, 0, 0.1)" /* Sombra suave para dar profundidade */,
        padding: "0 20px" /* Espaçamento interno (padding) */,
        "margin-top": "auto",
        transition:
          "background-color 0.3s ease, box-shadow 0.3s ease" /* Transições suaves */,
      },
      ColClass: {
        border: "solid rgba(128, 128, 128, 0.322) 1.5px",
        width: "100%",
        color: "black !important",
        "border-radius": "10px",
        display: "flex",
        "align-items": "center",
        "justify-content": "center",
        "font-size": "14px",
        padding: "10px" /* Ajuste de espaçamento interno */,
        "text-align": "center",
      },
      searchInput: {
        borderBottom: "solid rgba(128, 128, 128, 1) 1px",
        width: "684px",
        color: "black !important",
      },
      searchInputBtn: {
        "font-size": "22px",
      },
      mobile: {
        main: {
          "background-color": 'white',
          'border-bottom': mainColor + " 1px solid",
          padding: '30px 20px' 
        },
        logoUrl: logo,
        logoStyle: {
          width: "100px !important",
        },
        navIcon: {
          icon: "fas fa-bars",
          style: {
            "font-size": "23px !important",
            color: iconColor,
          },
        },
        cart: {
          icon: "mdi mdi-shopping-outline cart-icon",
          style: {
            "font-size": "27px !important",
            color: iconColor,
          },
        },
        searchInput: {
          position: "relative",
          border: "solid rgba(128, 128, 128, 0.322) 1px",
          background: "rgba(255, 255, 255, 0.877)",
          width: "100%",
          color: "black !important",
          height: "40px",
          width: "90%",
          padding: "0 0 0 10px",
          margin: "0 5% 0 5% !important",
        },
        searchInputBtn: {
          position: "absolute",
          margin: "30px 0 0 0px",
          right: "10px",
          bottom: "0px",
          "box-shadow": "none !important",
          "font-size": "23px !important",
          height: "40px !important",
          background: "none !important",
          color: iconColor,
        },
      },
    },
    navBar: {
      main: {
        "background-color": "#f5e9e6",
        // borderBottom: "solid rgba(0, 0, 0, 1) 1px",
        "font-family": "'Montserrat', sans-serif",
      },
      navText: {
        color: "black",
        fontWeight: "bold",
        "font-size": "16px",
        padding: "10px 15px 10px 15px",
        "text-transform": "uppercase",
      },
      sub: {
        "background-color": "white",
      },
      subText: {
        color: "black",
      },
       mobile: {
      main: {
        background: "#ffffff",
        color: "#1a1a1a",
        padding: "0",
      },
      linkStyle: {
        padding: "12px 20px",
        background: "#ffffff",
      },
      // links quando logado
      linkList: [
        {
          name: "Minha conta",
          link: "/conta/minha-conta",
          style: { color: "#1a1a1a", "font-weight": "600", "font-size": "14px" },
          icon: { class: "mdi-account-outline", style: { color: "#fff", "font-size": "20px" } },
        },
        {
          name: "Meus pedidos",
          link: "/conta/pedidos",
          style: { color: "#1a1a1a", "font-weight": "500", "font-size": "14px" },
          icon: { class: "mdi-package-variant-closed", style: { color: "#fff", "font-size": "20px" } },
        },
        {
          name: "Sair",
          link: "/logout",
          style: { color: "#a12828", "font-weight": "600", "font-size": "14px" },
          icon: { class: "mdi-logout-variant", style: { color: "#fff", "font-size": "20px" } },
        },
      ],
      // bloco de login quando deslogado
      login: {
        name: "Login",
        link: "/login",
        Icon: '/svg/navBar/user.svg',
        IconStyle: {

        },
        style: { 
          color: "#000", 
          "font-weight": "400", 
          "font-size": "15px", 
          "font-family": "Lexend, sans-serif",
          "text-decoration": "none" },
        icon: { class: "mdi-account", style: { color: "#fff", "font-size": "20px" } },
      },
      // estilo base dos links do menu
      itemStyle: {
        color: "#1a1a1a",
        "text-decoration": "none",
        "font-weight": "500",
        "font-size": "14px",
      },
      // estilos do bloco de categorias
      categories: {
        containerStyle: { padding: "0 20px 20px 20px", background: "#fff" },
        panelStyle: { "border-bottom": "1px solid #e0e0e0" },
        headerStyle: { color: "#111", "font-weight": "600", "font-size": "15px" },
        contentStyle: { background: "#fff" },
        subItemStyle: { color: "#666", "font-size": "14px" },
        chevronStyle: { color: "#666", "font-size": "18px" },
      },
    },
    },
    index: {
      carousel: {
        interval: 3000, // Intervalo entre slides em milissegundos
        frameRate: 3 / 8, // Proporção de altura baseada na largura
        items: [
          {
            src: "https://images.pexels.com/photos/4050345/pexels-photo-4050345.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
            link: "/link1",
          },
          {
            src: "https://images.pexels.com/photos/4050315/pexels-photo-4050315.jpeg?auto=compress&cs=tinysrgb&h=750&w=1260",
            link: "/link2",
          },
        ],
      },
      cards: [
        {
          src: "https://github.com/desenvolvimento1-gransys/Images/blob/master/image(1).jpg?raw=true",
          title: "Principais escolhas!",
          link: "/",
        },
        {
          src: "https://github.com/desenvolvimento1-gransys/Images/blob/master/image(2).jpg?raw=true",
          title: "Novidades",
          link: "/shop2",
        },
      ],
      smallCards: [
        {
          src: "https://github.com/desenvolvimento1-gransys/Images/blob/master/image(3).jpg?raw=true",
          title: "Acessórios",
          link: "/shop3",
        },
        {
          src: "https://github.com/desenvolvimento1-gransys/Images/blob/master/image(4).jpg?raw=true",
          title: "Brinquedos",
          link: "/shop4",
        },
        {
          src: "https://github.com/desenvolvimento1-gransys/Images/blob/master/image(5).jpg?raw=true",
          title: "Vestuário Pet",
          link: "/shop4",
        },
      ],    
      information: {
        items: [
          {
            icon: "mdi mdi-truck-check-outline",
            bold: "  Frete grátis",
            text: "acima de R$ 399,99",
          },
          {
            icon: "mdi mdi-credit-card-check-outline",
            bold: `  ${merchantInfo.installment}x s/ juros`,
            text: "nos cartões de crédito",
          },
          {
            icon: "mdi mdi-package-variant-closed-check",
            bold: "Pronta entrega",
            text: "em todo site",
          },
        ],
        rowClass: {},
        colClass: {
          color: "black !important",
        },
        icons: {
          "font-size": "30px",
        },
        boldText: {
          "font-family": "'Montserrat', sans-serif !important",
          padding: "0 0 25px 0 !important",
          "font-size": "14px",
          color: "black !important",
        },
        text: {
          "padding-bottom": "5px",
          "font-size": "12px",
        },
        mobile: {
          iconsStyle: {
            color: "black !important",
          },
          boldTextStyle: {
            color: "black !important",
          },
          textStyle: {
            color: "black !important",
          },
        },
      },
    },
    search: {
      home: {
        main: {
          margin: "110px 25px 90px 25px",
        },
        title: "Novidades",
        titleStyle: {
          "text-transform": "uppercase",
          "border-top": "solid grey 1px",
          "margin-top": "50px",
          "font-size": "35px",
          "letter-spacing": "10px",
          color: "black",
        },
        titleClass: "text-center",
      },
      alert: {
        cols: 11,
        sm: 8,

        style: {
          "max-width": "300px !important",
        },
        justify: "center",
        align: "center",

        icon: "mdi-alert-box-outline",
        color: iconColor,

        text: "Não foi possível encontrar nenhum produto!",
      },
      showMoreBtn: {
        title: "Ver Mais",
        main: {
          margin: "90px 0 0 0",
          height: "45px !important",
          width: "35% !important",
          border: "none",
          "background-color": secondaryColor,
          color: mainColor,
          "font-size": "12px !important",
        },
      },
      accordion: {
        main: {},
        expPanel: {
          "min-width": "120px",
          margin: "8px 0 0 0 !important",
        },
        expHeader: {
          "font-size": "14px",
        },
        expContent: {
          "max-height": "300px",
          "overflow-x": "hidden",
          "overflow-y": "auto",
        },
        expColorCheckBox: {
          height: "30px !important",
          "margin-top": "5px !important",
          "margin-bottom": "5px !important",
        },
        expSizeCheckBox: {
          height: "30px !important",
          "margin-top": "5px !important",
          "margin-bottom": "5px !important",
        },
      },
      category: {
        main: {},
        accordion: {
          cols: 3,
          xl: 2,
        },
        items: {
          cols: 9,
          xl: 10,
          xs: 12,
        },
        titleStyle: {
          "border-bottom": "solid  rgba(128, 128, 128, 0.214) 1px",
        },
      },
      productCard: {
        imgAspectRatio: "0.7",
        placeholder: logoAlt,

        mainStyle: {
          padding: "20px 12px 0px 12px",
          margin: "15px 0 0 0",
          'border-radius': '0 !important',
          height: "100% !important"
        },
        installmentConfig: {
          installment: merchantInfo.installment,
        },
        imgStyle: {
          height: "auto",
        },
        nameStyle: {
            padding: "0px",
            fontWeight: "700",
            fontFamily: '"Montserrat", sans-serif',
            fontSize: "15px",
            overflow: "hidden",
            display: "-webkit-box",
            WebkitLineClamp: 1,
            WebkitBoxOrient: "vertical",
            textOverflow: "ellipsis"
          },

        textArea: {
          style: {
            "min-height": "59px",
            height: "100vh",
            "max-height": "66px",
          },
        },
        discountPriceStyle: {
          "margin-left": " 0px !important",
          "text-decoration": "line-through",
          color: "rgba(128, 128, 128, 0.803)",
          "font-size": "14px",
        },
        priceStyle: {
          "font-weight": "700 !important",
        },
        installmentPriceStyle: {
          padding: "0px 0 0 0 !important",
          "font-weight": "500 !important",
          "font-size": "14px !important",
          color: "#3b4e3c !important",
        },
        noBalanceProduct: {
          style: {
            margin: "0px !important",
            color: "grey",
            "font-weight": "600 !important",
          },
          class: {},
        },
        buttonStyle: {
          margin: "0px 0 0 0",
          width: "auto",
          height: "40px",
          'text-decoration': "none !important",
          "font-size": "12px",
          "background-color": '#463010 !important',
          color: "white",
          "border-radius": "none !important",
        },
        btnName: "Comprar",
        hrStyle: {
          color: mainColor, 
        },
      },
    },
        productPage: {
             mainStyle: {
    backgroundColor: '#ffffff',
    padding: '24px 0 48px 0',
  },

  // COLUNA ESQUERDA (IMAGENS)
  availableImgColStyle: {
    padding: '0px 16px',
  },

  availableImgCardStyle: {
    borderRadius: '8px',
    border: '1px solid #eee',
    cursor: 'pointer',
    overflow: 'hidden',
    boxShadow: 'none',
  },

  availableImgStyle: {
    backgroundColor: '#f5f5f5',
  },

  selectedImgColStyle: {
    padding: '0 16px',
  },

  // COLUNA DIREITA (INFORMAÇÕES)
  

  // TÍTULO DO PRODUTO
  productNameStyle: {
    // o grosso do estilo está no .product-title do CSS,
    // aqui só complemento se precisar
    marginBottom: '8px',
    color: '#111827',
  },
  productNameClass: 'product-title',

  // MARCA
  brand: {
    style: {
      fontSize: '13px',
      color: '#6b7280',
      marginBottom: '2px',
    },
    class: '',
  },

  // REFERÊNCIA
  ref: {
    show: true,
    style: {
      fontSize: '13px',
      color: '#6b7280',
      marginBottom: '8px',
    },
    class: '',
  },

  // AVISO SEM ESTOQUE
  noStock: {
    name: 'Produto esgotado',
    style: {
      color: '#b91c1c',
      fontWeight: 600,
      marginTop: '8px',
      fontSize: '14px',
    },
    class: '',
  },

  // CORES
  color: {
    mainStyle: {
      marginTop: '12px',
    },
    titleStyle: {
      fontSize: '14px',
      fontWeight: 600,
      color: '#111827',
      marginBottom: '6px',
    },
    titleClass: '',
    btnStyle: {
      border: '1px solid #e5e7eb',
      borderRadius: '50%',
      width: '28px',
      height: '28px',
      minWidth: '28px',
      padding: 0,
    },
    selectedBtnStyle: {
      border: '2px solid #111827',
      borderRadius: '50%',
      width: '28px',
      height: '28px',
      minWidth: '28px',
      padding: 0,
    },
    btnClass: '',
  },

  // TAMANHOS
  size: {
    mainStyle: {
      marginTop: '18px',
    },
    titleStyle: {
      fontSize: '14px',
      fontWeight: 600,
      color: '#111827',
      marginBottom: '6px',
    },
    titleClass: '',
    btn: {
      defaultStyle: {
        borderRadius: '4px',
        border: '1px solid #d1d5db',
        backgroundColor: '#ffffff',
        color: '#111827',
        minWidth: '40px',
        height: '36px',
        textTransform: 'none',
        fontWeight: 500,
        fontSize: '14px',
      },
      selectedStyle: {
        borderRadius: '4px',
        border: '1px solid #111827',
        backgroundColor: '#111827',
        color: '#ffffff',
        minWidth: '40px',
        height: '36px',
        textTransform: 'none',
        fontWeight: 600,
        fontSize: '14px',
      },
      disabledStyle: {
        borderRadius: '4px',
        border: '1px solid #e5e7eb',
        backgroundColor: '#f3f4f6',
        color: '#9ca3af',
        minWidth: '40px',
        height: '36px',
        textTransform: 'none',
        fontWeight: 400,
        fontSize: '14px',
      },
    },
  },

  // PREÇO + BOTÃO COMPRAR
  priceAndBuy: {
    mainStyle: {
      marginTop: '24px',
    },
    priceStyle: {
      fontFamily: "'Lexend', sans-serif",
      fontWeight: 700,
      fontSize: '26px',
      color: '#111827',
      margin: '4px 0',
    },
    installments: true,
    installmentStyle: {
      fontSize: '13px',
      color: '#4b5563',
    },
    buyBtnStyle: {
      backgroundColor: '#111827',
      color: '#ffffff',
      textTransform: 'uppercase',
      fontWeight: 600,
      width: '100%',
      height: '50px',
      borderRadius: '4px',
      padding: '10px 18px',
    },
  },

  
            experience: {},
            conhecaTambem: {
                images: [
                    { src: '/imagem1.jpg',
                        name: "ANIMAL PRINT VOLTOU COM TUDO!",
                        name2: " DESCUBRA COMO USAR A ESTAMPA QUERIDINHA DO MOMENTO E ARRASAR NO LOOK!",
                        link: "https://www.instagram.com/reel/DIcPf4Sgg80/?igsh=NnhrbGhkNmVreGM=",
                     },
                    { src: '/imagem2.jpg',
                        name: "JAQUETA OVERSIZE RACING É O TOQUE DE ESTILO QUE SEU LOOK PEDE ",
                        name2: "VEJA COMO USAR!",
                        link: "https://www.instagram.com/p/DH8hWnAgyeO/?igsh=cXFkbDh6ZndmOGlm",
                     },
                    { src: '/imagem3.jpg',
                        name: "A CALÇA CARGO É ATITUDE",
                        name2: "SE E SE DESTAQUE COM ESTILO SURREAL!",
                        link: "https://www.instagram.com/reel/DIt19fTR-wq/?igsh=MW5kaW9yMm54ZXU5ag==",
                     }
                  ],
                
                btnStyle:{
                    background: 'black',
                    color: 'white',
                    'font-size': '8pt',
                    'font-family': '"Archivo Black", sans-serif !important',
                    'font-weight': '800 !important',
                    width: '150px',
                    'z-index': '1',
                    'position': 'absolute',
                    'top': '80%',
                    'left': '16.5%',
                    'transform': 'translate(-30%, -50%)',
                },
                scopo: {
                    position: 'relative',
                    display: 'inline-block',
                  },
                  imagem: {
                    width: '430px',
                    height: 'auto',
                    display: 'block',
                    marginLeft: '20px',
                    borderRadius: '50px !important',
                    marginRight: '10px',
                  },
                  description: {
                    position: 'absolute',
                    top: '50%',
                    left: '30px',
                    right: '30px',
                    transform: 'translateY(-60%)',
                    fontSize: '10pt',
                    color: 'white',
                    fontWeight: '800',
                    fontFamily: '"Archivo Black", sans-serif',
                    zIndex: '1',
                    textShadow: '2px 2px 4px rgba(0,0,0,0.7)',
                    lineHeight: '1.2',
                    textAlign: 'left',
                    padding: '0px 10px',
                  },
                  
                  description2: {
                    position: 'absolute',
                    top: '60%',
                    left: '30px',
                    right: '30px',
                    transform: 'translateY(-50%)',
                    fontSize: '10pt',
                    color: 'white',
                    fontWeight: '600',
                    fontFamily: '"Archivo Black", sans-serif',
                    zIndex: '1',
                    textShadow: '2px 2px 4px rgba(0,0,0,0.7)',
                    lineHeight: '1.2',
                    textAlign: 'left',
                    padding: '5px 10px',
                    borderRadius: '10px'
                  },
                  
                  
                  Title: {
                    text: 'CONHEÇA TAMBÉM',
                    marginLeft: '40px',
                    fontSize: '22pt',
                    color: 'black',
                    letterSpacing: '3px',
                    fontFamily: '"Archivo Black", sans-serif !important',
                  },
                  imagemStyle: {
                    width: '430px',
                    height: '350px',
                    'object-fit': 'cover',
                    display: 'block',
                    'box-shadow': '0 4px 8px rgba(0,0,0,0.2)'
                  },                  
                  btnStyle: {
                    text: 'VER TUDO',
                    background: 'black',
                    color: 'white',
                    fontSize: '10pt',
                    fontFamily: '"Archivo Black", sans-serif !important',
                    fontWeight: '800 !important',
                    width: '120px',
                    zIndex: '1',
                    position: 'absolute',
                    bottom: '13%',
                    left: '30px',
                    transform: 'none',
                    borderRadius: '25px',
                    boxShadow: '2px 2px 4px rgba(0,0,0,0.3)'
                  },
            },
           // DESCRIÇÃO
  description: {
    mainStyle: {
      marginTop: '24px',
    },
    titleStyle: {
      fontSize: '14px',
      fontWeight: 600,
      color: '#111827',
    },
  },
            noStock: {
                mobile: {
                    name: 'Produto Indisponível',
                    style: {
                        margin: '20px 0 20px 0 ',
                        'font-size': '18px',
                        'color': errorColor
                    },
                    class: null
                },
                name: 'Produto Indisponível',
                style: {
                    margin: '130px 0 60px 0 ',
                    'font-size': '23px',
                    'color': errorColor
                },
                class: null
            },
            searchSection: {
                style: {
                    'font-family': '"lexend","sans-serif"'
                },
                title: {
                    name: 'Talvez você goste',
                    style: {
                        'font-size': '20px !important',
                        'font-weight': 'bold'
                    },
                    class: null
                },
                config: {
                    items: 12,
                    displaySize: {
                        sm: 4,
                        md: 2,
                        xl: 2,
                        cols: 6
                    },
                    params: {
                    }
                },
            },
            mobile: {
  mainRowStyle: {
    padding: '20px 5% 0 5%'
  },

  // TÍTULO
  productNameStyle: {
    'font-family': '"Poppins", sans-serif !important',
    'font-weight': '600',
    'font-size': '22px',
    'line-height': '1.2',
    'margin': '0 0 8px 0'
  },
  productNameClass: {
    'font-family': '"Poppins", sans-serif !important'
  },

  selectedImgColStyle: {},

  // PREÇO / PARCELAS
  priceAndBuy: {
    installments: merchantInfo.installment,
    installmentStyle: {
      'font-family': '"Poppins", sans-serif !important',
      'font-size': '14px',
      'font-weight': '500',
      'color': '#6b7280' // cinza do print
    },
    mainStyle: {
      margin: '20px 0 16px 0 !important',
      'border-top': '1px solid rgba(128, 128, 128, 0.25)',
      'border-bottom': '1px solid rgba(128, 128, 128, 0.25)',
      width: '100% !important'
    },
    priceStyle: {
      'font-family': '"Poppins", sans-serif !important',
      'font-weight': '700',
      'font-size': '24px',
      padding: '0 !important',
      margin: '0 !important',
      'color': '#000' // se quiser vermelho do print "À vista"
    },
    buyBtnStyle: {
      'background-color': 'black !important',
      color: `${lightTextColor} !important`,
      height: '55px',
      width: '100%'
    }
  },

  // TAMANHOS
  size: {
    mainStyle: { margin: '12px 0 8px 0' },
    titleStyle: {
      'font-family': '"Poppins", sans-serif !important',
      'font-weight': '700',
      'font-size': '14px',
      'margin-bottom': '8px'
    },
    titleClass: {},
    btn: {
      // estado normal
      defaultStyle: {
        'box-sizing': 'border-box',
        'min-width': '0 !important',
        'width': '123px !important',
        'height': '40px !important',
        'border': '1px solid #cfd8e3 !important',
        'background-color': '#fff',
        'padding': '0 !important',
        'margin': '0 10px 10px 0',
        'color': '#3b4d65',
        'font-family': '"Poppins", sans-serif !important',
        'font-size': '14px',
        'border-radius': '10px',
        'box-shadow': '0 1px 0 rgba(16,24,40,.04)'
      },
      defaultClass: {},

      // selecionado
      selectedStyle: {
        'box-sizing': 'border-box',
        'min-width': '0 !important',
        'width': '123px !important',
        'height': '40px !important',
        'border': '2px solid #ffffffff !important',
        'background-color': '#000000ff !important',
        'padding': '0 !important',
        'margin': '0 10px 10px 0',
        'color': '#ffffffff',
        'font-weight': '600',
        'font-size': '14px',
        'border-radius': '10px',
        'box-shadow': '0 1px 0 rgba(16,24,40,.05)'
      },

      // desabilitado (com “risco” diagonal)
      disabledStyle: {
        'box-sizing': 'border-box',
        'min-width': '0 !important',
        'width': '123px !important',
        'height': '40px !important',
        'border': '1px solid #e5e7eb !important',
        'background-color': '#fff',
        'padding': '0 !important',
        'margin': '0 10px 10px 0',
        'color': '#9ca3af',
        'border-radius': '10px',
        'opacity': '.8',
        // truquezinho do risco diagonal só com inline style
        'background-image': 'linear-gradient(130deg, transparent 45%, #c8d1dc 45%, #c8d1dc 55%, transparent 55%)',
        'background-size': '100% 100%',
        'background-repeat': 'no-repeat'
      }
    }
  },

  // CORES
  color: {
    mainStyle: { margin: '10px 0 0 0' },
    titleStyle: {
      'font-family': '"Poppins", sans-serif !important',
      'font-weight': '700',
      'font-size': '14px',
      'text-transform': 'none'
    },
    titleClass: {},
    // swatch padrão
    btnStyle: {
      'box-sizing': 'border-box',
      'min-width': '0 !important',
      'width': '84px !important',
      'height': '34px !important',
      'padding': '0 !important',
      'margin': '0 12px 12px 0',
      'border-radius': '8px !important',
      'border': '1px solid rgba(0,0,0,.12) !important',
      'box-shadow': '0 1px 0 rgba(16,24,40,.04)'
    },
    // swatch selecionado com contorno interno
   selectedBtnStyle: {
  'box-sizing': 'border-box',
  'min-width': '0 !important',
  'width': '84px !important',
  'height': '34px !important',
  'padding': '4px !important',
  'margin': '0 12px 12px 0',
  'border-radius': '8px !important',
  'border': '1px solid rgba(0, 0, 0, 0.18) !important', // Corrigido: removido "))"
  'box-shadow': '0 0 0 2px rgba(0, 0, 0, 0.06) !important' // Removido o "inset"
},
    btnClass: {}
  },

  // DESCRIÇÃO
  description: {
    mainStyle: { margin: '18px 0 8px 0' },
    titleStyle: {
      'font-family': '"Poppins", sans-serif !important',
      'font-weight': '700',
      'font-size': '14px',
      'margin-bottom': '6px'
    },
    textStyle: { 'white-space': 'pre-line', 'font-family': '"Poppins", sans-serif !important', fontSize: "12px" }
  },

  // Marca e Ref (mantidos, só saneei peso)
  brand: {
    style: {
      color: 'black',
      'font-size': '14px',
      'font-weight': '400',
      'font-family': '"Poppins", sans-serif !important',
      margin: '0 0 2px 0 !important'
    },
    class: null
  },
  ref: {
    show: true,
    style: {
      color: 'black',
      'font-size': '13px',
      'font-weight': '400',
      'font-family': '"Poppins", sans-serif !important',
      margin: '0 !important'
    },
    class: null
  }
}

        },
    cart: {
      cartDialog: {
        dialog: {
          style: {
            background: "none !important",
          },
          class: {},
          maxWidth: "700",
        },
        card: {
          style: {
            // overflow: 'hidden',
            height: "100%",
          },
          class: {},
        },
        headerRow: {
          style: {
            width: "auto",
            "border-bottom": "solid rgba(128, 128, 128, 0.148) 1px",
          },
        },
        titleCol: {
          title: "Minha Sacola",
          style: {
          },
          textClass: "",
          textStyle: {
            color: "grey",
            "font-weight": "bold",
          },
        },
        list: {
          rowStyle: {
            width: "100%",
          },
          rowStyleMobile: {
            width: "100%",
          },
          rowClass: null,
          productStyle: {
            "max-height": "60vh",
            "overflow-y": "auto",
            "overflow-x": "hidden",
          },
          img: {
            cols: 3,
            sm: 2,
            colStyle: {
              padding: "18px 0 18px 0  ",
            },
            imgStyle: {
              height: "100px",
              width: "100px",
            },
          },
          information: {
            cols: 4,
            sm: 6,
            nameStyle: {
              "font-size": "14px",
              padding: "0px !important",
              margin: "0px !important",
            },
            nameClass: {},
            colorStyle: {
              "font-size": "14px",
              padding: "0px !important",
              margin: "0px !important",
            },
            colorClass: {},
            sizeStyle: {
              "font-size": "14px",
              padding: "0px !important",
              margin: "0px !important",
            },
            sizeClass: {},
            qtdStyle: {
              "font-size": "14px",
              padding: "0px !important",
              margin: "0px !important",
            },
            qtdClass: {},
          },
          qtd: {
            input: false,
            cols: 5,
            sm: 3,
            labelStyle: {
              margin: "0px !important",
            },
            inputStyle: {
              "max-width": "110px",
            },
          },
          price: {
            cols: 5,
            sm: 3,
            colAlign: "right",
            totalStyle: {
              "font-size": "16px !important",
              "font-weight": "bold !important",
              padding: "0px !important",
              margin: "0px !important",
            },
            totalClass: {},
            eachStyle: {
              "font-size": "12px !important",
              padding: "0px !important",
              margin: "0px !important",
            },
            eachClass: {},
          },
          removeButton: {
            style: {
              "text-decoration": "underline",
              "font-size": "12px",
            },
          },
        },

        bottomRow: {
          style: {
            "border-top": "solid rgba(128, 128, 128, 0.148) 1px",
            "background-color": "white",
          },
          subTotal: {
            cols: 12,
            sm: 11,
            align: "right",
            text: {
              class: null,
              style: {
                "font-size": "18px",
                margin: "0px !important",
                padding: "0px !important",
                "background-color": "white",
              },
            },
          },
          backToBuys: {
            cols: 12,
            sm: 4,
            align: "center",

            color: cancelColor,
            class: "",

            style: {
              color: "black",
              "background-color": "white",
            },
          },
          goToCart: {
            cols: 12,
            sm: 4,
            align: "center",

            color: confirmColor,
            class: "",

            style: {
              color: "white",
            },
          },
        },
        noItemIcon: {
          style: {
            "font-size": "64px",
            color: iconColor,
          },
          class: "mdi mdi-cart-remove",
        },
        emptyText: {
          style: {},
          text: "Carrinho Vazio!!",
        },
        emptyButton: {
          style: {
            "background-color": mainColor,
            color: "black",
            textTransform: "none",
            fontSize: "16px",
          },
          text: "Voltar",
        },
      },
      cartScreen: {
        mainStyle: {
          position: "relative",
          "max-width": "1200px !important",
          margin: "30px auto 0 auto",
        },
        title: {
          name: "Meu Carrinho",
          style: {
            padding: "12px 0 0 0 ",
            "font-size": "22px",
            "border-bottom": "solid grey 1px",
          },
          class: null,
        },
        btnTop: {
          show: true,
          style: {
            float: "right",
            "background-color": "black",
            color: "white",
          },
        },
        list: {
          mobile: {
  // linha do item
  row: {
    class: "cart-item",
    style: {
      borderBottom: "1px solid rgba(128,128,128,.26)",
      padding: "12px 0",
      margin: "0",
      maxWidth: "100%"
    }
  },

  // coluna e imagem
  img: {
    cols: 3,
    sm: 3,
    colStyle: {
      padding: "0",
      display: "flex",
      alignItems: "center"
    },
    imgStyle: {
      width: "100px",
      height: "100px",
      borderRadius: "12px",
      objectFit: "cover"
    }
  },

  // nome + atributos
  name: {
    cols: 5,
    sm: 6,
    md: 6,
    alignSelf: "start",
    colStyle: { paddingLeft: "8px" },
    title: {
      class: "item-title",
      style: { margin: "0", fontWeight: "800", fontSize: "15px" }
    },
    info: {
      attrLineStyle: { margin: "2px 0", color: "#6b6b6b", fontSize: "15px" },
      indisponivelStyle: { color: "#e53935", fontWeight: "600", marginTop: "6px" }
    }
  },

  // quantidade + ações
  amount: {
    cols: 4,
    sm: 3,
    md: 3,
    colClass: "cart-qty pt-0",
    colAlign: "end",

    // preço mobile (linha acima dos botões)
    priceMobileStyle: { fontFamily: "Lexend, sans-serif", fontWeight: "700", fontSize: "15px" },

    // grupo de quantidade
    qtyGroupStyle: { display: "inline-flex", alignItems: "center", gap: "12px" },
    btnQtyStyle: {
      width: "40px",
      height: "40px",
      borderRadius: "10px",
      border: "1px solid #d6d6d6",
      background: "#fff",
      fontSize: "22px",
      lineHeight: "1",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      boxShadow: "0 1px 0 rgba(0,0,0,0.05)"
    },
    // pequenos “extras” para minus/plus
    btnMinusExtra: { color: "#6b6b6b" },
    btnPlusExtra: { background: "#9a1b1b", borderColor: "#9a1b1b", color: "#fff" },
    qtyValueStyle: { fontWeight: "700", fontSize: "15px", minWidth: "14px", textAlign: "center" }
  },

  // botão remover
  removeButton: {
    style: {
      background: "transparent",
      border: 0,
      color: "#9a1b1b",
      textDecoration: "underline",
      fontSize: "13px",
      padding: 0,
      cursor: "pointer"
    }
  },

  // card de frete (mobile)
  freightCard: {
    class: "freight-card",
    style: {
      background: "#fff",
      border: "1px solid #CAD8E5",
      borderRadius: "12px",
      padding: "16px"
    }
  },

  // resumo fixo no rodapé (mobile)
  resume: {
    fixed: { position: "fixed", left: 0, right: 0, bottom: "0", zIndex: 6, display: "flex", justifyContent: "center", pointerEvents: "none" },
    inner: {
      width: "100%",
      background: "#ffffff",
      borderRadius: "14px",
      boxShadow: "0 4px 20px rgba(0,0,0,.12)",
      padding: "12px 18px",
      pointerEvents: "auto",
      fontFamily: "Lexend, sans-serif"
    },
    line: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "6px" },
    label: { fontSize: "14px", color: "#444", fontWeight: 500 },
    value: { fontSize: "14px", fontWeight: 600, color: "#7E100B" },
    desconto: { color: "#b00020", fontWeight: 700 },
    totalLabel: { fontSize: "16px", fontWeight: 800, color: "#7E100B" },
    totalValue: { fontSize: "16px", fontWeight: 800, color: "#7E100B" },
    cta: { marginTop: "10px", background: "#7E100B", fontWeight: 700, color: "#fff", borderRadius: "10px" },
    spacer: { height: "180px" }
  }
},
  row: {
    style: {
      "border-bottom": "solid rgba(128, 128, 128, 0.26) 1px",
      "max-width": "1200px !important",
      margin: "0 auto",
      "padding": "12px 0"
    },
    class: null,
  },
  img: {
    cols: 3,
    // sm: 2,
    colStyle: {
      padding: "12px 0",
      margin: "0",
      "max-height": "140px !important",
      display: "flex",
      "align-items": "center"
    },
    imgStyle: {
      height: "100px",
      width: "100px",
      "border-radius": "12px",
      "object-fit": "cover"
    },
  },
  name: {
    cols: 5,
    sm: 4,
    md: 4,
    alignSelf: "center",
    colStyle: {},
    title: {
      style: {
        "font-size": "14px",
        padding: "0 !important",
        margin: "0 0 6px 0 !important",
        "font-weight": "bold",
      },
      class: null,
    },
  },
  info: {
    alignSelf: "center",
    cols: 6,
    sm: 4,
    md: 4,
    color: {
      cols: 12,
      md: 6,
      alignSelf: "center",
      style: {
        "font-size": "14px",
        padding: "0 !important",
        margin: "0 !important",
        color: "#6b6b6b"
      },
      class: null,
    },
    size: {
      cols: 12,
      md: 6,
      alignSelf: "center",
      style: {
        "font-size": "14px",
        padding: "0 !important",
        margin: "0 0 2px 0 !important",
        color: "#6b6b6b"
      },
      sizeClass: null,
    },
  },
  amount: {
    cols: 4,
    sm: 4,
    md: 2,
  },
  price: {
    cols: 6,
    sm: 3,
    md: 2,
    colAlign: "right",
    totalStyle: {
      "font-size": "16px !important",
      "font-weight": "bold",
      padding: "0 !important",
      margin: "0 !important",
      color: "#b00020"
    },
    totalClass: {},
    eachStyle: {
      "font-size": "12px !important",
      padding: "0 !important",
      margin: "0 !important",
      color: "#9c9c9c",
      "text-decoration": "line-through"
    },
    eachClass: {},
  },
  removeButton: {
    style: {
      "text-decoration": "underline",
      "font-size": "12px",
      color: "#9a1b1b"
    },
  },
},
        resume: {
  row: {
    style: {
      margin: "24px 0 20px 0",
      border: "1px solid rgba(112, 145, 201, 0.35)",  // azul clarinho
      "border-radius": "10px",
      "background": "#fff",
      "padding": "12px 14px",
      "box-shadow": "0 1px 0 rgba(0,0,0,0.03)"
    },
  },
  freight: {
    col: {
      cols: 12,
      sm: 12,
      align: "left",
      style: {
        color: "grey",
        "font-weight": "bold",
        "font-size": "22px",
        "border-right": "0",
        "padding": "2px 6px"
      },
    },
    title: {
      class: "freight-title",
      style: {
        color: "#6b6b6b",
        "font-weight": "800",
        "font-size": "18px",
        margin: "0 0 6px 0"
      },
    },
    input: {
      cols: "12",
      sm: "12",
      color: inputColor,
    },
    // valor de CEP e link como no print
    cepValue: { // se não existir no seu componente, ignore; é só para referência
      style: {
        color: "#9a1b1b",
        "font-weight": "700",
        "font-size": "14px",
        margin: "0 0 6px 0"
      }
    },
    checkCepLink: {
      text: "Não sei o meu CEP",
      style: {
        color: "#9a1b1b",
        "font-size": "12px",
        "text-decoration": "underline",
        margin: "0 0 8px 0 !important",
        cursor: "pointer"
      },
    },
    divider: {
      style: {
        "border-top": "1px solid #e3e7ee",
        margin: "8px 0 10px 0"
      }
    },
    radioGroup: {
      alignSelf: "center",
      cols: "12",
      sm: "12",
      color: inputColor,
      class: "mt-2",
      style: {
        "font-size": "13px !important",
        color: "#6b6b6b",
        "line-height": "1.35"
      },
    },
    otherCepLink: {
      text: "Calcular com outro CEP",
      style: {
        color: "#9a1b1b",
        "font-size": "12px !important",
        "text-decoration": "underline",
        margin: "6px 0 0 0 !important",
        cursor: "pointer"
      },
    },
  },
  info: {
    col: {
      cols: 12,
      sm: 5,
      align: "right",
      style: {},
    },
    resume: {
      style: {
        color: "grey",
        "font-weight": "bold",
        "font-size": "22px",
      },
      class: null,
    },
    subtotal: {
      style: { margin: "0px !important" },
      class: null,
    },
    freight: { style: {}, class: null },
    total: {
      style: {
        color: "black",
        "font-size": "22px",
        margin: "5px 0 0 0",
        "font-weight": "bold",
      },
      class: null,
    },
    installments: {
      show: true,
      installments: merchantInfo.installment,
      style: {
        margin: "0px",
        color: "grey",
        "font-weight": "bold",
        "font-size": "12px",
      },
    },
  },
},

        btnBottom: {
          show: true,
          style: {
            "background-color": confirmColor,
            color: "white",
            width: "250px",
            height: "45px",
          },
        },

        noItemIcon: {
          style: {
            "font-size": "64px",
            color: iconColor,
          },
          class: "mdi mdi-cart-remove",
        },
        emptyText: {
          text: "Seu carrinho está vazio!!",
          style: {
            color: 'black',
          },
        },
        emptyButton: {
          text: "Voltar às compras",
          style: {
            "background-color": cancelColor,
            color: "black",
          },
        },
      },
    },
    login: {
      outterRowAlign: "center",
      loginCol: {
        align: "center",
        cols: "11",
        sm: "6",

        style: {
          "max-width": "500px",
        },
      },
      title: {
        class: "text-start mt-5 mb-3",
        text: "Iniciar Sessão",
      },
      email: {
        class: "default-size",
        color: inputColor,
        label: "Email",
      },
      password: {
        class: "default-size",
        color: inputColor,
        label: "Password",
      },
      forgotPassword: {
        style: {
          top: "-19px",
          right: "11px",
          position: "absolute",
          "font-size": "13px",
          color: "blue",
        },
        class: "text-right",
        text: "Esqueci minha Senha",
      },
      loginBtn: {
        style: {
          width: "100%",
          "background-color": secondaryColor,
          color: mainColor,
        },
        class: "btn-go default-size acess-btn mt-5",
      },
      registerLink: {
        style: {
          "font-size": "14px",
        },
        class: "mt-3",

        quote: "Não tem uma conta?",
        text: "Cadastrar",
      },
      error: {
        text: "",
        style: {
          "margin-top": "-20px",
        },
      },
    },
    register: {
      justify: "center",

      cols: 11,
      sm: 8,
      xl: 4,

      title: {
        color: mainColor,
        class: "white--text",

        text: "Criar Conta",
      },

      company: {
        show: true,

        color: inputColor,
        label: "Empresa",

        isCompany: false,
      },
      name: {
        show: true,

        color: inputColor,
        label: "Nome Completo",
      },
      fantasyName: {
        show: true,

        color: inputColor,
        label: "Nome Fantasia",
      },
      companyName: {
        show: true,

        color: inputColor,
        label: "Razão Social",
      },
      phone: {
        show: true,

        color: inputColor,
        label: "Telefone",
      },
      cpf: {
        show: true,

        color: inputColor,
        label: "CPF",
      },
      cnpj: {
        show: true,

        color: inputColor,
        label: "CNPJ",
      },
      birthday: {
        show: true,

        color: inputColor,
        label: "Data de Nascimento *",
      },
      gender: {
        show: true,

        color: inputColor,
        label: "Sexo *",
      },
      email: {
        show: true,

        color: inputColor,
        label: "Email",
      },
      password: {
        show: true,

        color: inputColor,
        label: "Senha",
      },
      passwordConfirmation: {
        show: true,

        color: inputColor,
        label: "Confirmar Senha",
      },

      finishBtn: {
        cols: 8,
        sm: 6,

        style: {
          "background-color": mainColor,
          color: secondaryColor,
        },
        class: "btn-go default-size acess-btn mt-5",

        text: "Criar Conta",
        icon: "mdi-check",
      },

      error: {
        text: "",
        style: {},
      },
    },
    account: {
      cols: 9,

      tabs: {
        cols: 2,

        slider: {
          style: {
            "background-color": "grey",
          },
          size: 10,
        },
        activeStyle: {
          "background-color": mainColor,
          color: "brown !important",
        },
        regularStyle: {
          "background-color": "white !important",
          color: "black !important",
        },
        mobile: {
          slider: {
            color: "grey",
            size: 10,
          },

          activeStyle: {
            "background-color": mainColor,
            color: "grey !important",
            height: "40px !important",
          },
          regularStyle: {
            "background-color": "white !important",
            color: "black !important",
            height: "40px !important",
          },
        },
      },
      content: {
        cols: 10,
      },
      people: {
        title: {
          elevation: 0,

          style: {
            "background-color": "black",
            color: "white",
          },
          class: "",

          text: "Dados da Conta",
        },

        email: {
          cols: 12,
          sm: 12,
          alignSelf: "center",

          disabled: true,

          label: "Email *",
          color: inputColor,
          style: {
            color: "grey",
          },
          class: "",
        },
        companySwitch: {
          cols: 12,
          sm: 12,

          disabled: true,

          label: "Empresa",
          color: inputColor,
          style: {
            margin: "0 !important",
          },
          class: "",
        },
        name: {
          cols: 12,
          sm: 4,
          alignSelf: "center",

          disabled: false,

          label: "Nome Completo *",
          color: inputColor,
          style: {
            color: "grey",
          },
          class: "",

          errorMessage: "",
        },
        companyName: {
          cols: 12,
          sm: 4,
          alignSelf: "center",

          disabled: false,

          label: "Razão Social *",
          color: inputColor,
          style: {
            color: "grey",
          },
          class: "",

          errorMessage: "",
        },
        birthday: {
          cols: 12,
          sm: 4,
          alignSelf: "center",

          disabled: false,

          label: "Nascimento",
          color: inputColor,
          style: {
            color: "grey",
          },
          class: "",

          errorMessage: "",
        },
        phone: {
          cols: 12,
          sm: 4,
          alignSelf: "center",

          disabled: false,

          label: "Telefone (c/ DDD) *",
          color: inputColor,
          style: {
            color: "grey",
          },
          class: "",

          errorMessage: "",
        },
        cpfCnpj: {
          cols: 12,
          sm: 4,
          alignSelf: "center",

          disabled: false,

          label: "CPF/CNPJ *",
          color: inputColor,
          style: {
            color: "grey",
          },
          class: "",

          errorMessage: "",
        },
        gender: {
          cols: 12,
          sm: 3,
          alignSelf: "center",

          disabled: false,

          label: "Sexo *",
          color: inputColor,
          style: {},
          class: "",

          errorMessage: "",
        },

        error: {
          style: {},
        },
      },
      addresses: {
        title: {
          elevation: 0,

          style: {
            "background-color": "black",
            color: "white",
          },
          class: "",

          text: "Endereços",
        },

        input: {
          color: inputColor,
        },

        cep: {
          cols: 12,
          sm: 12,
          alignSelf: "",

          label: "Cep",
          style: {
            "max-width": "200px",
          },
          class: "",

          errorMessage: "",
        },
        street: {
          cols: 9,
          sm: 9,
          alignSelf: "",

          label: "Rua",
          style: {},
          class: "",

          errorMessage: "",
        },
        houseNumber: {
          cols: 3,
          sm: 3,
          alignSelf: "",

          label: "Nº",
          style: {},
          class: "",

          errorMessage: "",
        },
        neighborhood: {
          cols: 12,
          sm: 9,
          alignSelf: "",

          label: "Bairro",
          style: {},
          class: "",

          errorMessage: "",
        },
        city: {
          cols: 9,
          sm: 9,
          alignSelf: "",

          label: "Cidade",
          style: {},
          class: "",

          errorMessage: "",
        },
        estate: {
          cols: 3,
          sm: 3,
          alignSelf: "",

          label: "UF",
          style: {},
          class: "",

          errorMessage: "",
        },
        complement: {
          cols: 12,
          sm: 12,
          alignSelf: "",

          label: "Complemento",
          style: {},
          class: "",

          errorMessage: "",
        },
        observation: {
          cols: 12,
          sm: 12,
          alignSelf: "",

          label: "Observação",
          style: {},
          class: "",

          errorMessage: "",
        },
        saveBtn: {
          style: {
            float: "center",
            "background-color": confirmColor,
            color: "white",
          },
          class: "ml-1 btn-go",

          text: "Salvar",
        },

        error: {
          text: "",
          style: {},
        },

        divider: {
          style: {
            "background-color": "darkgrey",
          },
        },

        addBtn: {
          icon: "mdi-plus",
          text: "adicionar Endereço",
          style: {
            "background-color": confirmColor,
            color: "white",
          },
        },
      },
      orders: {
        title: {
          elevation: 0,

          style: {
            "background-color": "black",
            color: "white",
          },
          class: "",

          text: "Histórico de Pedidos",
        },
        detailsBtn: {
          color: mainColor,
          style: {
            color: secondaryColor,
          },
          class: "",
        },
        backToBuys: {
          color: cancelColor,
          style: {
            color: "black",
          },
          class: "",
        },
      },
    },
    orderDetails: {
      stepper: {
        payBtn: {
          style: {
            "background-color": confirmColor,
            color: "white",
          },
          class: "mt-3 mb-5",
        },
        step: {
          color: mainColor,
        },
      },
      deliveryDetails: {
        delivery: {
          cols: 12,
          md: 9,

          style: {},
          class: "",

          title: {
            style: {
              background: mainColor,
              color: "white",
            },
            class: "",
          },
        },
        pricing: {
          cols: 12,
          md: 3,

          style: {},
          class: "",

          title: {
            style: {
              background: mainColor,
              color: "white",
            },
            class: "",
          },
        },
      },
      productDetails: {
        header: {
          style: {
            background: mainColor,
            color: "white",
          },

          product: {
            cols: 12,
            sm: 6,
          },
          amount: {
            cols: 3,
          },
          totalPrice: {
            cols: 3,
          },
        },
        item: {
          style: {
            margin: "0",
            border: "solid rgba(0, 0, 0, 0.075) 0.1px",
          },

          img: {
            cols: 3,
            sm: 2,
          },
          product: {
            cols: 9,
            sm: 4,
          },
          amount: {
            cols: 7,
            sm: 3,
          },
          totalPrice: {
            cols: 5,
            sm: 3,
          },
        },
        footer: {
          style: {
            //'background-color': '#6B869F',
            "text-transform": "uppercase",
          },

          product: {
            cols: 7,
            sm: 9,
          },
          totalPrice: {
            cols: 5,
            sm: 3,
          },
        },
      },
    },
    payment: {
      closeOrderModal: {
        input: {
          color: inputColor,
        },
        addressBtn: {
          style: {
            background: confirmColor,
            color: "white",
          },
        },
        buyBtn: {
          style: {
            "background-color": confirmColor,
            color: "white",
          },
        },
      },
      creditCard: {
        front: {
          style: {
            "text-shadow": "black 1px 2px 5px",
            "box-shadow": "0px 0px 12px 0px grey",
            "border-radius": "15px",
            "background-color": mainColor,
            color: defaultGold,
          },
        },
        back: {
          style: {
            "text-shadow": "black 1px 2px 5px",
            "box-shadow": "0px 0px 12px 0px grey",
            "border-radius": "15px",
            "background-color": mainColor,
            color: defaultGold,
          },
        },
        disabled: {
          front: {
            style: {
              "text-shadow": "black 1px 2px 5px",
              "box-shadow": "0px 0px 12px 0px grey",
              "border-radius": "15px",
              "background-color": "lightgrey",
            },
          },
          back: {
            style: {
              "text-shadow": "black 1px 2px 5px",
              "box-shadow": "0px 0px 12px 0px grey",
              "border-radius": "15px",
              "background-color": "lightgrey",
            },
          },
        },
      },
      input: {
        color: mainColor,
      },
      payBtn: {
        style: {
          width: "100%",
          "background-color": confirmColor,
          color: "white",
        },
        class: "mr-5 mb-5",
      },
      backToBuys: {
        style: {
          "background-color": cancelColor,
          color: "black",
        },
        class: "mt-5 mb-5",
      },
    },
    footer: {
      mainStyle: {
        position: "inherit",
        padding: "50px",
        "min-height": "300px",
        "background-color": 'white ',
        "margin-top": "20px !important",
        "border-top": "1px solid grey",
        "border-bottom": "1px solid grey",
      },
      titleStyle: {
        "font-size": "22px",
        color: "#544424",
        "font-weight": "bold",
      },
      list: {
        align: "center",
      },
      institucionalList: [
        {
          name: "Quem Somos",
          route: "/quem-somos",
          style: {
            "text-decoration": "none !important",
            color: "black",
            "font-size": "15px",
          },
        },
        {
          name: "Políticas de Trocas",
          route: "/politicas-trocas",
          style: {
            "text-decoration": "none !important",
            color: "black",
            "font-size": "15px",
          },
        },

        {
          name: "Políticas de Entregas",
          route: "/politicas-entrega",
          style: {
            "text-decoration": "none !important",
            color: "black",
            "font-size": "15px",
          },
        },

        {
          name: "Políticas de Privacidade",
          route: "/politica-privacidade",
          style: {
            "text-decoration": "none !important",
            color: "black",
            "font-size": "15px",
          },
        },
      ],
      contactList: [
        {
          name: merchantInfo.phone,
          style: {
            color: "black",
            "font-size": "12px",
          },
          icon: "mdi mdi-phone",

          iconStyle: {
            color: iconColor,
            align: "center",
          },
        },
        {
          name: merchantInfo.whatsappNumber,
          style: {
            color: "black",
            "font-size": "12px",
          },
          icon: "mdi mdi-whatsapp",

          iconStyle: {
            color: iconColor,
            "font-size": "18px",
          },
        },
        /*{
                    name: merchantInfo.address,
                    style: {
                        color: 'black',
                        'font-size': '13px'
                    },
                    icon: 'mdi mdi-map-legend',
                    iconStyle: {
                        color: iconColor
                    }
                }*/
      ],
      logoSession: {
        style: {},
        align: "center",
        logoSrc: logoAlt,
        logoStyle: {
          align: "center",
          height: "auto",
          width: "100px",
        },
        midiaLinks: [
          {
            icon: "mdi mdi-instagram",
            iconStyle: {
              color: "black",
              "font-size": "33px",
            },
            href: merchantInfo.instagram,
            target: "_blank",
            rel: "noopener noreferrer",
          },
          {
            icon: "mdi mdi-facebook",
            iconStyle: {
              color: "black",
              "font-size": "33px",
            },
            href: merchantInfo.facebook,
            target: "_blank",
            rel: "noopener noreferrer",
          },
          {
            icon: "mdi mdi-whatsapp",
            iconStyle: {
              color: "black",
              "font-size": "33px",
            },
            href: merchantInfo.whatsappLink,
          },
        ],
        midiaLinks2: [
          {
            icon: "mdi mdi-instagram",
            iconStyle: {
              color: "black",
              "font-size": "20px",
            },
            href: merchantInfo.instagram,
            target: "_blank",
            rel: "noopener noreferrer",
          },
          {
            icon: "mdi mdi-google-maps",
            iconStyle: {
              color: "black",
              "font-size": "33px",
            },
            href: merchantInfo.facebook,
            target: "_blank",
            rel: "noopener noreferrer",
          },
          {
            icon: "mdi mdi-whatsapp",
            iconStyle: {
              color: "black",
              "font-size": "20px",
            },
            href: merchantInfo.whatsappLink,
          },
        ],
      },
      paymentSession: {
        align: "center",
        color: "white",

        cards: [
          {
            class: "",
            style: "",
            src: "/cardsBuySession/card-master.png",
          },
          {
            class: "",
            style: "",
            src: "/cardsBuySession/visa.png",
          },
          {
            class: "",
            style: "",
            src: "/cardsBuySession/amex.png",
          },
          {
            class: "",
            style: "width: 53px !important",
            src: "/cardsBuySession/hipercard.png",
          },
          {
            class: "mb-3",
            style: "width: 53px !important",
            src: "/cardsBuySession/elo-white.png",
          },
        ],
      },
      copyrightSession: {
        copyright: merchantInfo.copyright,
        security: merchantInfo.Security,
      },
    },
    floatingIcon: {
      backToTop: {
        style: {
          position: "fixed",
          right: "1%",
          bottom: "12%",
          width: "50px",
          height: "50px",
          opacity: 0.4,
          "z-index": 99,
        },
      },

      icon: "/whatsapp.svg",
      link: merchantInfo.whatsappLink,

      style: {
        position: "fixed",
        right: "1%",
        bottom: "3%",
        width: "50px",
        height: "50px",
        "z-index": 99,
      },
    },
    dialog: {
      exitDialog: {
        width: 300,
        align: "center",

        style: {
          padding: "10px",
        },

        cancelBtn: {
          width: "100",
          color: cancelColor,
          style: {
            color: "white",
          },
        },
        okBtn: {
          width: "100",
          color: confirmColor,
          style: {
            color: "white",
          },
        },
      },
    },
  },
});
