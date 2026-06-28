import { defineStore } from 'pinia'

export interface Movie {
  id: number
  title: string
  genre: string
  year: number
  rating: number
}

export const useMovieStore = defineStore('movies', {
  state: () => ({
    movies: [
      {
        id: 1,
        title: 'Avengers',
        genre: 'Action',
        year: 2019,
        rating: 9
      },
      {
        id: 2,
        title: 'Titanic',
        genre: 'Romance',
        year: 1997,
        rating: 8
      },
      {
        id: 3,
        title: 'Avatar',
        genre: 'Sci-Fi',
        year: 2022,
        rating: 9
      }
    ],
    search: ''
  }),

  getters: {
    filteredMovies(state) {
      return state.movies.filter(movie =>
        movie.title.toLowerCase().includes(state.search.toLowerCase())
      )
    },

    totalMovies(state) {
      return state.movies.length
    }
  },

  actions: {
    addMovie(movie: Movie) {
      this.movies.push(movie)
    },

    deleteMovie(id: number) {
      this.movies = this.movies.filter(movie => movie.id !== id)
    },

    setSearch(text: string) {
      this.search = text
    }
  }
})