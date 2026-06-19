<template>
  <div>
    <v-row class="mb-4">
      <v-col cols="12">
        <v-card color="secondary" class="text-center pa-4">
          <v-icon icon="mdi-chart-line" size="48" color="white"></v-icon>
          <h1 class="text-white mt-2">Статистика</h1>
          <p class="text-white">Анализ популяции муравьёв</p>
        </v-card>
      </v-col>
    </v-row>

    <v-row>
      <v-col cols="12" md="4">
        <v-card class="text-center pa-4" elevation="3">
          <v-icon icon="mdi-counter" size="48" color="primary"></v-icon>
          <div class="text-h3 font-weight-bold mt-2">{{ totalPopulation }}</div>
          <div class="text-subtitle-1">Всего муравьёв</div>
        </v-card>
      </v-col>

      <v-col cols="12" md="4">
        <v-card class="text-center pa-4" elevation="3">
          <v-icon icon="mdi-chart-arc" size="48" color="amber"></v-icon>
          <div class="text-h3 font-weight-bold mt-2">{{ averagePopulation }}</div>
          <div class="text-subtitle-1">Среднее на регион</div>
        </v-card>
      </v-col>

      <v-col cols="12" md="4">
        <v-card class="text-center pa-4" elevation="3">
          <v-icon icon="mdi-trophy" size="48" color="gold"></v-icon>
          <div class="text-h5 font-weight-bold mt-2">{{ leaderRegion.name }}</div>
          <div class="text-subtitle-1">{{ leaderRegion.population }} особей</div>
          <div class="text-caption">{{ leaderRegion.habitat }}</div>
        </v-card>
      </v-col>
    </v-row>

    <v-row class="mt-4">
      <v-col cols="12">
        <v-card elevation="3">
          <v-card-title class="bg-primary text-white">
            Детальная статистика по регионам
          </v-card-title>
          <v-data-table
            :headers="headers"
            :items="regions"
            class="elevation-1"
          >
            <template v-slot:item.population="{ item }">
              <v-progress-linear
                :model-value="(item.population / item.maxPopulation) * 100"
                color="primary"
                height="15"
                rounded
              >
                <template v-slot:default="{ value }">
                  <span class="text-white text-caption">{{ item.population }}</span>
                </template>
              </v-progress-linear>
            </template>
          </v-data-table>
        </v-card>
      </v-col>
    </v-row>

    <v-row class="mt-4">
      <v-col cols="12" class="text-center">
        <v-btn color="error" variant="outlined" @click="resetData" prepend-icon="mdi-refresh">
          Сбросить все данные
        </v-btn>
      </v-col>
    </v-row>

    <!-- Уведомление -->
    <v-snackbar v-model="snackbar.show" :color="snackbar.color" timeout="2000">
      {{ snackbar.text }}
    </v-snackbar>
  </div>
</template>

<script setup>
import { computed, reactive } from 'vue'
import { useStore } from 'vuex'

const store = useStore()
const regions = computed(() => store.state.regions)
const totalPopulation = computed(() => store.getters.totalPopulation)
const averagePopulation = computed(() => store.getters.averagePopulation)
const leaderRegion = computed(() => store.getters.leaderRegion)

const snackbar = reactive({ show: false, text: '', color: 'success' })

const headers = [
  { title: 'Регион', key: 'name', sortable: true },
  { title: 'Вид', key: 'species' },
  { title: 'Популяция', key: 'population', sortable: true },
  { title: 'Место обитания', key: 'habitat' }
]

const resetData = () => {
  if (confirm('Сбросить все данные учёта муравьёв?')) {
    store.dispatch('reset')
    snackbar.show = true
    snackbar.text = 'Все данные сброшены!'
    snackbar.color = 'info'
  }
}
</script>