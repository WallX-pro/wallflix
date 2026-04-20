import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import Movies from './pages/Movies';
import WebSeries from './pages/WebSeries';
import Genre from './pages/Genre';
import GenreDetail from './pages/GenreDetail';
import MovieDetail from './pages/MovieDetail';
import SearchResults from './pages/SearchResults';
import Navbar from './components/Navbar';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/series" element={<WebSeries />} />
        <Route path="/genre" element={<Genre />} />
        <Route path="/genre/:genreId" element={<GenreDetail />} />
        <Route path="/movie/:id" element={<MovieDetail />} />
            <Route path="/search" element={<SearchResults />} />
          </Routes>
        </main>
        <footer className="w-full bg-black text-gray-500 text-center py-6 text-xs mt-auto">
          © 2026 Wallflix. All rights reserved. | For educational use only.
        </footer>
      </div>
    </Router>
  );
}

export default App;
