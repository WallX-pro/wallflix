import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { searchMulti } from '../api/tmdb';
import { useFetch } from '../hooks/useFetch';
import MovieCard from '../components/MovieCard';
import SkeletonCard from '../components/SkeletonCard';

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const q = searchParams.get('q') || '';
  const [debouncedQ, setDebouncedQ] = useState(q);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQ(q);
    }, 400);
    return () => clearTimeout(timer);
  }, [q]);

  const fetchResults = async () => {
    if (!debouncedQ.trim()) return { data: { results: [] } };
    return await searchMulti(debouncedQ);
  };

  const { data, loading, error } = useFetch(fetchResults, [debouncedQ]);

  // Filter for movies and tv with posters
  const validResults = (data?.results || []).filter(
    item => (item.media_type === 'movie' || item.media_type === 'tv') && item.poster_path
  );

  return (
    <div className="pt-24 min-h-screen px-6 pb-12 animate-fadeIn">
      {q && (
        <h1 className="text-3xl font-bold mb-8">
          Search results for: <span className="text-wallflix-red">"{q}"</span>
        </h1>
      )}

      {loading && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {[...Array(10)].map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      )}

      {!loading && !error && validResults.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {validResults.map(item => (
            <MovieCard key={item.id} item={item} />
          ))}
        </div>
      )}

      {!loading && !error && validResults.length === 0 && debouncedQ && (
        <div className="flex flex-col items-center justify-center mt-20 text-gray-400">
          <span className="text-6xl mb-4 opacity-50">🔍</span>
          <p className="text-xl">No results found for "{debouncedQ}"</p>
        </div>
      )}

      {!loading && error && (
        <div className="text-center text-red-500 font-medium py-10 mt-10">
          Something went wrong. Please try again.
        </div>
      )}
    </div>
  );
};

export default SearchResults;
