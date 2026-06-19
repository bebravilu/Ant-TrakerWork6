import { createStore } from 'vuex'

export default createStore({
  state() {
    return {
      regions: [
        {
          id: 1,
          name: 'Центральный',
          species: 'Formica rufa',
          population: 15240,
          maxPopulation: 50000,
          habitat: 'Смешанные леса',
          color: '#2E7D32'
        },
        {
          id: 2,
          name: 'Сибирь',
          species: 'Camponotus herculeanus',
          population: 8750,
          maxPopulation: 40000,
          habitat: 'Тайга',
          color: '#1B5E20'
        },
        {
          id: 3,
          name: 'Кавказ',
          species: 'Aphaenogaster subterranea',
          population: 21300,
          maxPopulation: 60000,
          habitat: 'Горные леса',
          color: '#F57C00'
        },
        {
          id: 4,
          name: 'Дальний Восток',
          species: 'Polyrhachis vicina',
          population: 9850,
          maxPopulation: 45000,
          habitat: 'Широколиственные леса',
          color: '#0288D1'
        }
      ]
    }
  },
  
  getters: {
    totalPopulation(state) {
      return state.regions.reduce((sum, region) => sum + region.population, 0)
    },
    
    averagePopulation(state) {
      const total = state.regions.reduce((sum, region) => sum + region.population, 0)
      return Math.round(total / state.regions.length)
    },
    
    leaderRegion(state) {
      return state.regions.reduce((max, region) => 
        region.population > max.population ? region : max
      , state.regions[0])
    },
    
    getRegionById: (state) => (id) => {
      return state.regions.find(region => region.id === id)
    }
  },
  
  mutations: {
    INCREMENT_POPULATION(state, regionId) {
      const region = state.regions.find(r => r.id === regionId)
      if (region && region.population < region.maxPopulation) {
        region.population += 100
      }
    },
    
    DECREMENT_POPULATION(state, regionId) {
      const region = state.regions.find(r => r.id === regionId)
      if (region && region.population >= 100) {
        region.population -= 100
      }
    },
    
    RESET_POPULATION(state) {
      state.regions.forEach(region => {
        if (region.id === 1) region.population = 15240
        if (region.id === 2) region.population = 8750
        if (region.id === 3) region.population = 21300
        if (region.id === 4) region.population = 9850
      })
    }
  },
  
  actions: {
    increment({ commit }, regionId) {
      commit('INCREMENT_POPULATION', regionId)
    },
    
    decrement({ commit }, regionId) {
      commit('DECREMENT_POPULATION', regionId)
    },
    
    reset({ commit }) {
      commit('RESET_POPULATION')
    }
  }
})