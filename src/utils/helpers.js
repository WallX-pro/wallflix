export const formatRating = (vote_average) => {
  if (!vote_average) return 'N/A';
  return `${Number(vote_average).toFixed(1)} / 10`;
};

export const formatDate = (date_string) => {
  if (!date_string) return 'N/A';
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return new Date(date_string).toLocaleDateString('en-US', options);
};

export const getPosterUrl = (path) => {
  const baseUrl = import.meta.env.VITE_TMDB_IMAGE_BASE;
  if (!path) return 'https://via.placeholder.com/500x750?text=No+Image';
  return `${baseUrl}${path}`;
};

export const getGenreNames = (genre_ids, genreMap) => {
  if (!genre_ids || !genreMap) return '';
  return genre_ids.map(id => genreMap[id]).filter(Boolean).join(', ');
};
