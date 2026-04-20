import { getTrending, getLatestMovies, getPopularMovies } from '../api/tmdb';
import HeroSection from '../components/HeroSection';
import MovieRow from '../components/MovieRow';

const Home = () => {
  return (
    <div className="pt-0 animate-fadeIn"> {/* Pt-0 since HeroSection handles overlapping the transparent navbar */}
      <HeroSection />
      
      <div className="-mt-10 relative z-10">
        <MovieRow 
          title="🔥 Trending Now" 
          fetchFn={() => getTrending('all', 'week')} 
        />
        <MovieRow 
          title="🆕 Latest Releases" 
          fetchFn={getLatestMovies} 
        />
        <MovieRow 
          title="⭐ Popular" 
          fetchFn={getPopularMovies} 
        />
      </div>
    </div>
  );
};

export default Home;
