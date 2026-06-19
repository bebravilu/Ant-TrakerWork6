<template>
  <div>
    <v-row class="mb-4">
      <v-col cols="12">
        <v-card color="primary" class="text-center pa-4">
          <v-icon icon="mdi-ant" size="48" color="white"></v-icon>
          <h1 class="text-white mt-2">Регионы России</h1>
          <p class="text-white">Учёт популяции муравьёв по регионам</p>
        </v-card>
      </v-col>
    </v-row>

    <v-row>
      <v-col v-for="region in regions" :key="region.id" cols="12" sm="6" md="3">
        <v-card class="fill-height" elevation="4">
          <v-card-title class="text-h6 pb-0">
            <v-icon icon="mdi-map-marker" :color="region.color"></v-icon>
            {{ region.name }}
          </v-card-title>
          <v-card-subtitle class="pt-2">
            Вид: {{ region.species }}
          </v-card-subtitle>
          <v-card-text class="text-center">
            <div class="text-h2 font-weight-bold" :style="{ color: region.color }">
              {{ region.population }}
            </div>
            <div class="text-caption">особей</div>
            <v-divider class="my-3"></v-divider>
            <div>
              <v-icon icon="mdi-forest" size="18"></v-icon>
              <span class="ml-1">{{ region.habitat }}</span>
            </div>
            <div class="mt-2">
              <v-progress-linear 
                :model-value="(region.population / region.maxPopulation) * 100" 
                :color="region.color"
                height="8"
                rounded
              ></v-progress-linear>
              <div class="text-caption mt-1">
                Максимум: {{ region.maxPopulation }}
              </div>
            </div>
          </v-card-text>
          <v-card-actions class="justify-center pb-3">
            <v-btn 
              size="small" 
              color="success" 
              variant="tonal" 
              @click="increment(region.id)"
              :disabled="region.population >= region.maxPopulation"
            >
              <v-icon icon="mdi-plus" start></v-icon>
              +100
            </v-btn>
            <v-btn 
              size="small" 
              color="error" 
              variant="tonal" 
              @click="decrement(region.id)"
              :disabled="region.population <= 0"
            >
              <v-icon icon="mdi-minus" start></v-icon>
              -100
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useStore } from 'vuex'

const store = useStore()
const regions = computed(() => store.state.regions)

const increment = (id) => {
  store.dispatch('increment', id)
}

const decrement = (id) => {
  store.dispatch('decrement', id)
}
</script>