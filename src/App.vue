<script setup lang="ts">
import { useThemeStore } from '@/stores/theme'
import HomeView from './views/HomeView.vue'

const theme = useThemeStore()
</script>

<template>
  <div :class="theme.darkMode ? 'dark' : 'light'">
    <HomeView />
  </div>
</template>