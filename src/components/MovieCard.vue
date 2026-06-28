<script setup lang="ts">
import { useFavoriteStore } from '@/stores/favorite'

defineProps<{
  movie: any
}>()

const favorite = useFavoriteStore()
</script>

<template>
  <div class="movie-card">
    <img :src="movie.poster" :alt="movie.title" />

    <div class="movie-info">
      <h2>{{ movie.title }}</h2>

      <p class="genre">{{ movie.genre }}</p>

      <p>{{ movie.year }}</p>

      <p class="rating">⭐ {{ movie.rating }}</p>

      <div class="movie-actions">
        <button class="btn favorite" @click="favorite.addFavorite(movie)">❤️ Favorite</button>

        <button class="btn details">Details</button>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.movie-card {
  width: 220px;
  background: #1e1e2f;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.25);
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease;
  display: flex;
  flex-direction: column;
  color: #fff;
}

.movie-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.4);
}

.movie-card img {
  width: 100%;
  height: 300px;
  object-fit: cover;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.movie-info {
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.movie-info h2 {
  font-size: 16px;
  margin: 0;
  font-weight: 600;
  line-height: 1.3;
}

.genre {
  font-size: 12px;
  color: #a1a1aa;
  background: rgba(255, 255, 255, 0.08);
  padding: 3px 8px;
  border-radius: 8px;
  display: inline-block;
  width: fit-content;
}

.movie-info p {
  margin: 0;
  font-size: 13px;
  color: #d4d4d8;
}

.rating {
  font-weight: 600;
  color: #facc15;
}

.movie-actions {
  display: flex;
  justify-content: space-between;
  margin-top: 10px;
  gap: 8px;
}

.btn {
  flex: 1;
  padding: 8px;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  font-size: 12px;
  transition: 0.2s ease;
}

.btn.favorite {
  background: #ef4444;
  color: white;
}

.btn.favorite:hover {
  background: #dc2626;
}

.btn.details {
  background: #3b82f6;
  color: white;
}

.btn.details:hover {
  background: #2563eb;
}
</style>
