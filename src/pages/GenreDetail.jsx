import { useParams } from 'react-router-dom';
import { getMoviesByGenre } from '../api/tmdb';
import { useFetch } from '../hooks/useFetch';
import MovieCard from '../components/MovieCard';
import SkeletonCard from '../components/SkeletonCard';
import { genres } from './Genre';

const GenreDetail = () => {
  const { genreId } = useParams();
  
  const genreObj = genres.find(g => g.id.toString() === genreId);
  const titleName = genreObj ? `${genreObj.emoji} ${genreObj.name} Movies` : 'Genre Movies';

  const { data, loading, error } = useFetch(() => getMoviesByGenre(genreId), [genreId]);

  return (
    <div className="pt-24 min-h-screen px-4 animate-fadeIn">
      <h1 className="text-3xl font-bold mb-8 px-2">{titleName}</h1>
      
      {loading && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {[...Array(15)].map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      )}

      {!loading && !error && data?.results && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {data.results.map(item => (
            <MovieCard key={item.id} item={{...item, media_type: 'movie'}} />
          ))}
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

export default GenreDetail;
