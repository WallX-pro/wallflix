import axios from 'axios';

const tmdbApi = axios.create({
  baseURL: import.meta.env.VITE_TMDB_BASE_URL,
  params: {
    api_key: import.meta.env.VITE_TMDB_API_KEY,
  },
});

export const getTrending = (mediaType = 'all', timeWindow = 'week') =>
  tmdbApi.get(`/trending/${mediaType}/${timeWindow}`);

export const getLatestMovies = () => tmdbApi.get(`/movie/now_playing`);

export const getPopularMovies = () => tmdbApi.get(`/movie/popular`);

export const getBollywoodMovies = () =>
  tmdbApi.get(`/discover/movie?with_origin_country=IN&with_original_language=hi`);

export const getHollywoodMovies = () =>
  tmdbApi.get(`/discover/movie?with_origin_country=US`);

export const getAnimeMovies = () =>
  tmdbApi.get(`/discover/movie?with_genres=16&with_origin_country=JP`);

export const getTrendingSeries = () => tmdbApi.get(`/trending/tv/week`);

export const getLatestSeries = () => tmdbApi.get(`/tv/on_the_air`);

export const getBollywoodSeries = () =>
  tmdbApi.get(`/discover/tv?with_origin_country=IN&with_original_language=hi`);

export const getHollywoodSeries = () =>
  tmdbApi.get(`/discover/tv?with_origin_country=US`);

export const getMoviesByGenre = (genreId) =>
  tmdbApi.get(`/discover/movie?with_genres=${genreId}`);

export const searchMulti = (query) =>
  tmdbApi.get(`/search/multi?query=${query}`);

export const getMovieDetails = (id) => tmdbApi.get(`/movie/${id}`);

export const getSeriesDetails = (id) => tmdbApi.get(`/tv/${id}`);

export const getGenreList = () => tmdbApi.get(`/genre/movie/list`);
