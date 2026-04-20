import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { getMovieDetails, getSeriesDetails } from '../api/tmdb';
import { useFetch } from '../hooks/useFetch';
import { formatRating, formatDate, getPosterUrl } from '../utils/helpers';

const MovieDetail = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const type = searchParams.get('type') || 'movie';
  const isSeries = type === 'tv';

  const fetchFullDetails = async () => {
    const tmdbRes = isSeries ? await getSeriesDetails(id) : await getMovieDetails(id);
    return { data: { tmdb: tmdbRes.data } };
  };

  const { data, loading, error } = useFetch(fetchFullDetails, [id, isSeries]);

  if (loading) {
    return (
      <div className="pt-16 min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-wallflix-red border-t-transparent flex-shrink-0 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (error || !data?.tmdb) {
    return (
      <div className="pt-24 min-h-screen flex flex-col items-center justify-center text-red-500 animate-fadeIn">
        <p>Failed to load details. Please try again later.</p>
        <button className="mt-4 text-white underline hover:text-gray-300 transition-colors" onClick={() => navigate(-1)}>Go Back</button>
      </div>
    );
  }

  const { tmdb } = data;
  const title = tmdb.title || tmdb.name;
  const backdropUrl = tmdb.backdrop_path ? `https://image.tmdb.org/t/p/original${tmdb.backdrop_path}` : '';
  const dateStr = tmdb.release_date || tmdb.first_air_date;

  return (
    <div className="min-h-screen pb-16 bg-wallflix-dark animate-fadeIn">
      {/* Top Section - Backdrop */}
      <div className="relative w-full h-[55vh] bg-black">
        {backdropUrl && (
          <img 
            src={backdropUrl} 
            alt={title} 
            className="absolute inset-0 w-full h-full object-cover opacity-50 md:opacity-70" 
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-wallflix-dark via-black/40 to-transparent" />
        
        {/* Back Button */}
        <button 
          onClick={() => navigate(-1)}
          className="absolute top-24 left-4 md:left-12 z-20 flex items-center gap-2 text-white/80 hover:text-white transition-colors bg-black/40 hover:bg-black/60 px-4 py-2 rounded-full cursor-pointer backdrop-blur-sm"
        >
          <span className="font-medium text-sm">← Back</span>
        </button>
      </div>

      {/* Detail Card Overlay */}
      <div className="relative z-10 -mt-24 px-6 md:px-12 max-w-7xl mx-auto flex flex-col md:flex-row gap-8">
        <div className="flex-shrink-0 flex justify-center md:block">
          <img 
            src={getPosterUrl(tmdb.poster_path)} 
            alt={title} 
            className="w-40 md:w-52 rounded-xl shadow-2xl object-cover bg-gray-800"
          />
        </div>

        <div className="flex-grow md:mt-24">
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-3 tracking-tight">{title}</h1>
          
          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-300 font-medium mb-4">
            <span className="bg-white/10 px-2 py-0.5 rounded text-white">{formatDate(dateStr)}</span>
            {tmdb.runtime > 0 && <span>⏱ {tmdb.runtime} min</span>}
            <div className="flex items-center gap-3 ml-2">
              <span className="flex items-center gap-1 text-yellow-400 font-semibold drop-shadow">⭐ {formatRating(tmdb.vote_average)}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            {tmdb.genres?.map(g => (
              <span key={g.id} className="bg-white/10 border border-white/5 text-gray-200 rounded-full px-4 py-1.5 text-xs tracking-wide">
                {g.name}
              </span>
            ))}
          </div>

          <p className="text-gray-300 mb-8 max-w-3xl leading-relaxed text-sm md:text-base drop-shadow-sm">
            {tmdb.overview}
          </p>

          <div className="pt-6">
            <h2 className="text-xl font-semibold text-white mb-4">Download</h2>
            <div className="flex flex-wrap gap-3">
              {['480p', '720p', '1080p'].map(res => (
                <button 
                  key={res} 
                  onClick={() => {}} 
                  className="bg-wallflix-red hover:bg-red-700 active:scale-95 text-white font-semibold px-6 py-2.5 rounded-lg transition-all duration-200 shadow-lg shadow-red-900/20"
                >
                  {res}
                </button>
              ))}
            </div>
            <p className="text-xs text-gray-500 mt-4 italic">*Download links are for demo purposes only</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;
