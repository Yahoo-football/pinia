import { defineStore } from 'pinia'

export const useThemeStore = defineStore('theme', {
  state: () => ({
    darkMode: false
  }),

  getters: {
    theme(state) {
      return state.darkMode ? '🌙 Dark' : '☀️ Light'
    }
  },

  actions: {
    toggleTheme() {
      this.darkMode = !this.darkMode
    }
  }
})