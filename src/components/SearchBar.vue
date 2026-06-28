<script setup lang="ts">
import { useMovieStore } from '@/stores/movie'

const movie = useMovieStore()
</script>

<template>
  <div class="search-box">
    <input type="text" placeholder="🔍 Search movie..." v-model="movie.search" />
  </div>
</template>
