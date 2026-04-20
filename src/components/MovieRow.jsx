import { useFetch } from '../hooks/useFetch';
import MovieCard from './MovieCard';
import SkeletonCard from './SkeletonCard';

const MovieRow = ({ title, fetchFn }) => {
  const { data, loading, error } = useFetch(fetchFn);

  if (loading) {
    return (
      <div className="my-8 px-8">
        <h2 className="text-xl font-bold mb-4">{title}</h2>
        <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-2">
          {[...Array(6)].map((_, i) => (
            <SkeletonCard key={i} className="w-36 md:w-44 h-[216px] md:h-[264px]" />
          ))}
        </div>
      </div>
    );
  }

  if (error || !data || !data.results || data.results.length === 0) {
    return null;
  }

  return (
    <div className="my-8 px-8">
      <h2 className="text-xl font-bold mb-4">{title}</h2>
      <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-2">
        {data.results.map((item) => (
          <MovieCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
};

export default MovieRow;
