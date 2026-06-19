<template>
  <v-app>
    <v-app-bar color="primary" density="comfortable">
      <v-icon icon="mdi-ant" color="white" size="large" class="ml-2 mr-2"></v-icon>
      <v-app-bar-title class="text-white font-weight-bold">
        Муравьи России
      </v-app-bar-title>
      <v-spacer></v-spacer>
      
      <v-btn :to="'/'" variant="text" class="text-white">
        <v-icon icon="mdi-map-marker" start></v-icon>
        Регионы
      </v-btn>
      <v-btn :to="'/statistics'" variant="text" class="text-white">
        <v-icon icon="mdi-chart-line" start></v-icon>
        Статистика
      </v-btn>
    </v-app-bar>

    <v-main class="bg-green-lighten-5">
      <v-container>
        <router-view />
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
import { RouterView } from 'vue-router'
</script>