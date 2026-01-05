import { baseApiUrl, catchError, storeId, itensPerPage } from "@/Settings/global";
import axios from "axios";

let defaultPath = '/ecommerce/search/'

const callParamsSearch = function ({ commit }, payload, filters) {
  if (filters) {
    defaultWithFiltersSearch({ commit }, payload)
  } else {
    defaultSearch({ commit }, payload)
  }

}

const callSearch = function ({ commit }, payload) {
  if (payload.text !== undefined) {
    searchText({ commit }, payload)
  } else {
    if ($nuxt.$store.state.Layouts.config.search.filters && $nuxt.$route.path !== '/') {
            defaultSearch({ commit })

    } else {
       defaultWithFiltersSearch({ commit }, payload)
    }
  }
}

const getSearchParams = function ({ commit }) {
  let data = $nuxt.$store.state.Settings.routeSearchSettings

  if ($nuxt.$route.path === '/') {
    return $nuxt.$store.state.Settings.home.searchParams
  }

  let path = $nuxt.$route.path.replace('/busca', '')
  path = path.replace(/\/$/, '')

  const segments = path.split('/').filter(Boolean)
  // ['blusas', 't-shirt']

  const categoria = segments[0] || null
  const subCategoria = segments[1] || null

  const result = data.find(route => route.route === `/${categoria}`)

  if (!result) return null

  commit('SET_SECTIONNAME', result.name)

  // 👉 SETA O SUBTÍTULO
  if (subCategoria) {
    commit('SET_SUBTITLE', subCategoria.replace('-', ' '))
  } else {
    commit('SET_SUBTITLE', null)
  }

  return {
    ...result.params,
    categoria,
    subCategoria
  }
}

const defaultSearch = function ({ commit }, params) {
  $nuxt.$nextTick(() => {
    $nuxt.$loading.start()
  })
  
  if (!params) {
    params = getSearchParams({ commit })
  }
  
  console.log('🔍 Params iniciais:', params)
  
  let payload = {
    company_id: storeId,
  }
  
  // Define itens por página
  if (!params || !params.items_per_page) {
    payload.items_per_page = itensPerPage
  }
  
  // VERIFICA SE TEM GRUPO
  const hasGroup = params && params.group_name && params.group_name.trim() !== ''
  
  if (hasGroup) {
    console.log('🎯 DETECTADO GRUPO:', params.group_name, '- Removendo categorias')
    
    // Payload apenas com grupo (sem categorias)
    payload = {
      ...payload,
      group: params.group_name,
      group_name: params.group_name,
      // Copia outros campos úteis
      ...(params.definition_name && { definition_name: params.definition_name }),
      ...(params.kids !== undefined && { kids: params.kids }),
      ...(params.only_sale !== undefined && { only_sale: params.only_sale }),
      ...(params.items_per_page && { items_per_page: params.items_per_page })
    }
    
    // Adiciona categoria APENAS se for realmente necessário
    // Mas o grupo tem prioridade
    if (params.categoria && params.categoria !== params.group_name) {
      payload.categoria = params.categoria
      console.log('ℹ️  Categoria mantida (não conflita com grupo):', params.categoria)
    }
    
  } else {
    // SEM GRUPO: mantém lógica normal
    console.log('📝 Sem grupo - Mantendo todos os params')
    
    if (params) {
      payload = { ...payload, ...params }
      
      // Ainda adiciona group se existir
      if (params.group_name) {
        payload.group = params.group_name
      }
    }
  }
  
  console.log('📤 Payload final enviado:', payload)
  
  // Restante do código (filtros, chamada API, etc.)
  let data = $nuxt.$store.state.Search.list
  if ($nuxt.$store.state.Search.selectedSizes) {
    data = []
    payload.sizes = $nuxt.$store.state.Search.selectedSizes
  }
  if ($nuxt.$store.state.Search.selectedColors) {
    data = []
    payload.colors = $nuxt.$store.state.Search.selectedColors
  }

  axios.post(`${baseApiUrl + defaultPath}default-search`, payload)
    .then(res => {
      console.log('✅ Busca concluída. Itens:', res.data.data?.length || 0)
      data.push(...res.data.data)
      if (data < 1) {
        commit('SET_SMILE', true)
      }
      commit('SET_LIST', data)
      commit('SET_CURRENTPAGE', res.data.current_page)
      commit('SET_PAGES', res.data.last_page)
      commit('SET_LOADEDSEARCH', true)

    })
    .catch(e => {
      catchError(e)
    })
    .finally(() => {
      $nuxt.$nextTick(() => {
        $nuxt.$loading.finish()
      })
    });
}

const defaultWithFiltersSearch = function ({ commit }, params) {
  console.log(params, 'paramentros para busca')
  
  // Zera TODOS os arrays no início
  commit('SET_LIST', [])
  commit('SET_LIST_PROD2', [])
  commit('SET_LIST_PROD3', [])
  
  $nuxt.$nextTick(() => {
    $nuxt.$loading.start()
  })
  
  if (!params) {
    params = getSearchParams({ commit })
  }

  // Payload base comum
  let basePayload = {
    company_id: storeId,
    items_per_page: params.items_per_page || itensPerPage
  }

  // Payload específico baseado nas condições
  let specificPayload = {};

  if (params.group_name === 'New In') {
    specificPayload = {
      group_name: 'New In',
      definition_name: params.definition_name,
      category_name: params.category_name
    }
  } else if (params.group_name === 'Outlet') {
    specificPayload = {
      group_name: 'Outlet',
      definition_name: params.definition_name
    }
  } else if (params.group_name === 'Ultimos Pares') {
    specificPayload = {
      group_name: 'Ultimos Pares',
      definition_name: params.definition_name
    }
  } else {
    specificPayload = {
      definition_name: params.definition_name,
      category_name: params.category_name,
      ...params
    }
  }

  // Combina o payload base com o específico
  let payload = {
    ...basePayload,
    ...specificPayload
  }

  console.log(payload, 'Payload final para envio')

  axios.post(`${baseApiUrl + defaultPath}default-search-filters`, payload)
    .then(res => {
      if (Object.keys($nuxt.$route.query).length == 0) {
        let data = res.data.data.data // Pega os dados diretamente da resposta
        
        if (data.length < 1) {
          commit('SET_SMILE', true)
        }
        
        console.log(data, 'o q vem aqui ?')
        
        // Define para qual lista os dados vão baseado nos parâmetros
        if (params.group_name === 'New In') {
          commit('SET_LIST', data)
        } else if (params.group_name === 'Ultimos Pares') {
          commit('SET_LIST_PROD2', data)
        } else if (params.group_name === 'Outlet') {
          commit('SET_LIST_PROD3', data)
        } else {
          commit('SET_LIST', data)
        }
      }
      
      commit('SET_CURRENTPAGE', res.data.data.current_page)
      commit('SET_PAGES', res.data.data.last_page)
      commit('SET_LOADEDSEARCH', true)
      commit('SET_SIZES', res.data.filters.sizes)
      commit('SET_COLORS', res.data.filters.colors)
    })
    .catch(e => {
      catchError(e)
    })
    .finally(() => {
      $nuxt.$nextTick(() => {
        $nuxt.$loading.finish()
      })
    });
}
const searchText = function ({ commit }, payload) {
  $nuxt.$nextTick(() => {
    $nuxt.$loading.start()
  }),
    axios
      .post(`${baseApiUrl + defaultPath}text`, {
        company_id: storeId,
        ...payload,
      })
      .then((res) => {
        commit('SET_LIST', res.data)
        commit('SET_LOADEDSEARCH', true)
      })
      .catch(e => {
        catchError(e)
      })
      .finally(() => {
        $nuxt.$nextTick(() => {
          $nuxt.$loading.finish()
        })
      });
}

const nextPageDefaultSearch = function ({ commit, state }) {

  commit('SET_NEXTPAGESPINNER', true)
  let params = getSearchParams({ commit })
  let payload = {
    ...params,
    company_id: storeId,
    items_per_page: itensPerPage,
    page: state.currentPage + 1
  }
  if ($nuxt.$store.state.Search.selectedSizes) {
    payload.sizes = $nuxt.$store.state.Search.selectedSizes
  }
  if ($nuxt.$store.state.Search.selectedColors) {
    payload.colors = $nuxt.$store.state.Search.selectedColors
  }

  axios.post(`${baseApiUrl + defaultPath}default-search`, payload)
    .then(res => {
      let data = $nuxt.$store.state.Search.list
      data.push(...res.data.data)
      if (data < 1) {
        commit('SET_SMILE', true)
      }
      commit('SET_LIST', data)
      commit('SET_CURRENTPAGE', res.data.current_page)
      commit('SET_PAGES', res.data.last_page)
    })
    .catch(e => {
      catchError(e)
    })
    .finally(() => {
      commit('SET_NEXTPAGESPINNER', false)
    });
}

const setSelectedColors = function ({ commit }, value) {
  commit('SET_SELECTEDCOLORS', value)
}

const setSelectedSizes = function ({ commit }, value) {
  commit('SET_SELECTEDSIZES', value)
}

const cleanSelectedColors = function ({ commit }, value) {
  commit('SET_SELECTEDCOLORS', value)
}

const cleanSelectedSizes = function ({ commit }, value) {
  commit('SET_SELECTEDSIZES', value)
}

const cleanColors = function ({ commit }) {
  commit('SET_COLORS', [])
}

const cleanSizes = function ({ commit }, value) {
  commit('SET_SIZES', [])
}


const cleanList = function ({ commit }) {
  commit('SET_LIST', [])
  commit('SET_LIST_PROD2', [])
  commit('SET_LIST_PROD3', [])
  commit('SET_CURRENTPAGE', 0)
  commit('SET_PAGES', 0)
  commit('SET_SMILE', false)
  commit('SET_SECTIONNAME', null)
  commit('SET_LOADEDSEARCH', false)
}





export default {
  callSearch,
  defaultSearch,
  defaultWithFiltersSearch,
  cleanList,
  setSelectedColors,
  setSelectedSizes,
  cleanSelectedColors,
  cleanSelectedSizes,
  cleanColors,
  cleanSizes,
  nextPageDefaultSearch,
  callParamsSearch
}