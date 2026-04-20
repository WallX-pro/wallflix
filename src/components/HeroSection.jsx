import { useState, useEffect, useMemo } from 'react';
import { getTrending, getGenreList } from '../api/tmdb';
import { useFetch } from '../hooks/useFetch';
import { formatRating, getGenreNames } from '../utils/helpers';
import { Link } from 'react-router-dom';

const HeroSection = () => {
  const [mounted, setMounted] = useState(false);
  const { data: trendingData, loading: trendingLoading } = useFetch(() => getTrending('all', 'week'));
  const { data: genresData } = useFetch(getGenreList);

  useEffect(() => {
    // trigger animation sequentially after data load
    if (!trendingLoading && trendingData?.results?.length > 0) {
      setTimeout(() => setMounted(true), 100);
    }
  }, [trendingLoading, trendingData]);

  const heroMovie = useMemo(() => {
    if (!trendingData?.results) return null;
    return trendingData.results.find((item) => item.backdrop_path) || trendingData.results[0];
  }, [trendingData]);

  const genreMap = useMemo(() => {
    if (!genresData?.genres) return {};
    return genresData.genres.reduce((acc, genre) => {
      acc[genre.id] = genre.name;
      return acc;
    }, {});
  }, [genresData]);

  if (trendingLoading || !heroMovie) {
    return <div className="w-full h-[75vh] md:h-[80vh] bg-gray-900 animate-pulse" />;
  }

  const title = heroMovie.title || heroMovie.name || heroMovie.original_name;
  const isMovie = heroMovie.media_type === 'movie' || heroMovie.title;
  const linkUrl = isMovie ? `/movie/${heroMovie.id}` : `/series/${heroMovie.id}`;
  const backdropUrl = heroMovie.backdrop_path 
    ? `https://image.tmdb.org/t/p/original${heroMovie.backdrop_path}`
    : `https://image.tmdb.org/t/p/w1280${heroMovie.poster_path}`;

  const year = (heroMovie.release_date || heroMovie.first_air_date || '').substring(0, 4);

  return (
    <div 
      className="relative w-full h-[75vh] md:h-[80vh] bg-black"
    >
      {/* Background Image */}
      <img
        src={backdropUrl}
        alt={title}
        className="absolute inset-0 w-full h-full object-cover opacity-80"
      />
      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-wallflix-dark via-black/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/20 to-transparent" />

      {/* Content */}
      <div className="absolute bottom-0 left-0 w-full px-8 pb-16 md:pb-24">
        <div 
          className={`max-w-3xl transition-all duration-1000 ease-out transform ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">
            {title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 mb-4 text-sm font-medium">
            <span className="text-yellow-400 drop-shadow">⭐ {formatRating(heroMovie.vote_average)}</span>
            {year && <span className="text-gray-300 font-semibold">{year}</span>}
            
            {/* Genre Pills */}
            {heroMovie.genre_ids && genreMap && (
              <div className="flex gap-2 text-xs">
                {heroMovie.genre_ids.slice(0, 3).map(id => genreMap[id]).filter(Boolean).map(genre => (
                  <span key={genre} className="bg-white/10 backdrop-blur-sm rounded-full px-3 py-1">
                    {genre}
                  </span>
                ))}
              </div>
            )}
          </div>

          <p className="max-w-2xl text-gray-300 text-sm md:text-base line-clamp-3 mb-6 drop-shadow-md">
            {heroMovie.overview}
          </p>

          <Link
            to={linkUrl}
            className="inline-flex items-center gap-2 bg-wallflix-red hover:bg-red-700 text-white font-semibold px-6 py-2.5 rounded transition-colors"
          >
            <span>Play Now</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
