import { Link } from 'react-router-dom';
import { getPosterUrl, formatRating } from '../utils/helpers';

const MovieCard = ({ item }) => {
  // item can be either a movie or tv series from TMDB
  const isMovie = item.media_type === 'movie' || item.title;
  const title = item.title || item.name;
  const linkUrl = isMovie ? `/movie/${item.id}` : `/series/${item.id}`;

  return (
    <Link 
      to={linkUrl}
      className="group w-36 md:w-44 flex-shrink-0 cursor-pointer transition-all duration-200 hover:scale-105 hover:brightness-110 hover:shadow-lg hover:shadow-red-900/30"
    >
      <img
        src={getPosterUrl(item.poster_path)}
        alt={title}
        className="w-full h-auto rounded-lg object-cover bg-gray-800"
        loading="lazy"
      />
      <div className="mt-2">
        <h3 className="text-sm font-medium truncate text-gray-200 group-hover:text-white transition-colors">
          {title}
        </h3>
        <p className="text-xs text-yellow-400 mt-0.5 font-medium">
          ⭐ {formatRating(item.vote_average)}
        </p>
      </div>
    </Link>
  );
};

export default MovieCard;
