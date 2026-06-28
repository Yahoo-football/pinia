<script setup lang="ts">
import { useFavoriteStore } from '@/stores/favorite'
import { useThemeStore } from '@/stores/theme'

const favorite = useFavoriteStore()
const theme = useThemeStore()
</script>

<template>
  <nav>
    <div class="logo">🎬 Movie Catalog</div>

    <div class="nav-right">
      <span class="favorite-count"> ❤️ {{ favorite.totalFavorites }} </span>
      <button class="theme-btn" @click="theme.toggleTheme()">
        {{ theme.theme }}
      </button>
    </div>
  </nav>
</template>
