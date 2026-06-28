<script setup lang="ts">
import Navbar from '@/components/NavBar.vue'
import SearchBar from '@/components/SearchBar.vue'
import MovieCard from '@/components/MovieCard.vue'

import { useMovieStore } from '@/stores/movie'

const movieStore = useMovieStore()
</script>

<template>

<Navbar/>

<SearchBar/>

<p>Total Movies : {{ movieStore.totalMovies }}</p>
<div style="display: flex;">

    <MovieCard
    v-for="movie in movieStore.filteredMovies"
    :key="movie.id"
    :movie="movie"
    />
</div>

</template>