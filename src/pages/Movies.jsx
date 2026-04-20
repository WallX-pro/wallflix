import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getTrending, getLatestMovies, getBollywoodMovies, getHollywoodMovies, getAnimeMovies } from '../api/tmdb';
import { useFetch } from '../hooks/useFetch';
import MovieCard from '../components/MovieCard';
import SkeletonCard from '../components/SkeletonCard';

const TABS = [
  { id: 'trending', label: 'Trending', fetchFn: () => getTrending('movie', 'week') },
  { id: 'latest', label: 'Latest Releases', fetchFn: getLatestMovies },
  { id: 'bollywood', label: 'Bollywood', fetchFn: getBollywoodMovies },
  { id: 'hollywood', label: 'Hollywood', fetchFn: getHollywoodMovies },
  { id: 'anime', label: 'Anime', fetchFn: getAnimeMovies, hidden: true },
];

const Movies = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const filterParam = searchParams.get('filter');
  
  const initialTab = TABS.find(t => t.id === filterParam) ? filterParam : 'trending';
  const [activeTab, setActiveTab] = useState(initialTab);

  useEffect(() => {
    if (filterParam && TABS.find(t => t.id === filterParam)) {
      setActiveTab(filterParam);
    }
  }, [filterParam]);

  const activeTabData = TABS.find(t => t.id === activeTab) || TABS[0];
  const { data, loading, error } = useFetch(activeTabData.fetchFn, [activeTab]);

  const handleTabClick = (id) => {
    setActiveTab(id);
    setSearchParams({ filter: id });
  };

  return (
    <div className="pt-16 min-h-screen animate-fadeIn">
      <div className="sticky top-16 z-40 bg-wallflix-dark/95 backdrop-blur-sm border-b border-gray-800 px-4 py-3">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide">
          {TABS.filter(tab => !tab.hidden || activeTab === tab.id).map(tab => (
            <button
              key={tab.id}
              onClick={() => handleTabClick(tab.id)}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeTab === tab.id 
                  ? 'bg-wallflix-red text-white' 
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 py-6">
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
    </div>
  );
};

export default Movies;
