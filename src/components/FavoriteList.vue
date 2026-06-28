<script setup lang="ts">
import Navbar from '@/components/NavBar.vue'
import MovieCard from '@/components/MovieCard.vue'

import { useFavoriteStore } from '@/stores/favorite'

const favoriteStore = useFavoriteStore()
</script>

<template>
  <Navbar />

  <div class="container">
    <h1>❤️ Favorite Movies</h1>

    <p>Total Favorites: {{ favoriteStore.favorites.length }}</p>

    <div v-if="favoriteStore.favorites.length" class="movie-list">
      <MovieCard
        v-for="movie in favoriteStore.favorites"
        :key="movie.id"
        :movie="movie"
      />
    </div>

    <div v-else class="empty">
      <h2>No favorite movies yet.</h2>
      <p>Add some movies to your favorites ❤️</p>
    </div>
  </div>
</template>

<style scoped>
.container {
  width: 90%;
  margin: 30px auto;
}

h1 {
  text-align: center;
  margin-bottom: 10px;
}

p {
  text-align: center;
  color: #666;
}

.movie-list {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 20px;
  margin-top: 30px;
}

.empty {
  margin-top: 60px;
  text-align: center;
  color: #888;
}
</style>