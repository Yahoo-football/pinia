import { defineStore } from 'pinia'

export const useFavoriteStore = defineStore('favorite', {
  state: () => ({
    favorites: [] as any[],
  }),

  getters: {
    totalFavorites: (state) => state.favorites.length,
  },

  actions: {
    addFavorite(movie: any) {
      const exists = this.favorites.find((m) => m.id === movie.id)

      if (!exists) {
        this.favorites.push(movie)
      }
    },

    removeFavorite(id: number) {
      this.favorites = this.favorites.filter((m) => m.id !== id)
    },

    isFavorite(id: number) {
      return this.favorites.some((m) => m.id === id)
    },
  },
})