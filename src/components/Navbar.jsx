import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import { auth, loginWithGoogle, logout } from '../services/firebase';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [showMoviesDropdown, setShowMoviesDropdown] = useState(false);
  const [showSeriesDropdown, setShowSeriesDropdown] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const location = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    try {
      await loginWithGoogle();
    } catch (error) {
      console.error("Login failed", error);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery("");
      setMobileMenuOpen(false); // Close mobile menu if searching
    }
  };

  const navLinkClass = (path) => {
    const isActive = location.pathname === path;
    return `cursor-pointer transition-all duration-200 py-4 ${
      isActive 
        ? 'text-white font-semibold border-b-2 border-wallflix-red' 
        : 'text-gray-400 hover:text-white'
    }`;
  };

  const DropdownItem = ({ to, children }) => (
    <Link 
      to={to} 
      onClick={() => setMobileMenuOpen(false)}
      className="block w-full px-4 py-2 text-sm text-gray-300 hover:bg-gray-800 hover:text-white"
    >
      {children}
    </Link>
  );

  return (
    <>
      <nav 
        className={`fixed top-0 w-full z-50 h-16 px-4 md:px-8 transition-all duration-300 ${
          scrolled 
            ? 'shadow-lg bg-black' 
            : 'bg-gradient-to-b from-black/90 to-transparent backdrop-blur-sm'
        }`}
      >
        <div className="flex justify-between items-center h-full">
          {/* Left: SVG Logo */}
          <Link to="/" onClick={() => setMobileMenuOpen(false)}>
            <img
              src="/src/assets/wallflix-logo.svg"
              alt="Wallflix"
              className="h-10 w-auto"
            />
          </Link>

          {/* Desktop Center: Nav Links */}
          <div className="hidden md:flex items-center space-x-8 text-sm">
            <Link to="/" className={navLinkClass("/")}>
              Home
            </Link>
            
            <div 
              className="relative group"
              onMouseEnter={() => setShowMoviesDropdown(true)}
              onMouseLeave={() => setShowMoviesDropdown(false)}
            >
              <Link to="/movies" className={navLinkClass("/movies")}>
                Movies
              </Link>
              {showMoviesDropdown && (
                <div className="absolute top-full left-0 mt-0 w-40 bg-wallflix-card rounded shadow-lg py-2 border border-gray-800">
                  <DropdownItem to="/movies?filter=trending">Trending</DropdownItem>
                  <DropdownItem to="/movies?filter=latest">Latest Releases</DropdownItem>
                  <DropdownItem to="/movies?filter=bollywood">Bollywood</DropdownItem>
                  <DropdownItem to="/movies?filter=hollywood">Hollywood</DropdownItem>
                  <DropdownItem to="/movies?filter=anime">Anime</DropdownItem>
                </div>
              )}
            </div>

            <div 
              className="relative group"
              onMouseEnter={() => setShowSeriesDropdown(true)}
              onMouseLeave={() => setShowSeriesDropdown(false)}
            >
              <Link to="/series" className={navLinkClass("/series")}>
                Web Series
              </Link>
              {showSeriesDropdown && (
                <div className="absolute top-full left-0 mt-0 w-40 bg-wallflix-card rounded shadow-lg py-2 border border-gray-800">
                  <DropdownItem to="/series?filter=trending">Trending</DropdownItem>
                  <DropdownItem to="/series?filter=latest">Latest Releases</DropdownItem>
                  <DropdownItem to="/series?filter=hollywood">Hollywood</DropdownItem>
                  <DropdownItem to="/series?filter=bollywood">Bollywood</DropdownItem>
                </div>
              )}
            </div>

            <Link to="/genre" className={navLinkClass("/genre")}>
              Genre
            </Link>
          </div>

          {/* Desktop Right: Search Bar & Auth */}
          <div className="hidden md:flex items-center space-x-6">
            <form onSubmit={handleSearchSubmit} className="relative">
              <input 
                type="text" 
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-gray-800/80 backdrop-blur text-white rounded-full pl-4 pr-10 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-wallflix-red placeholder-gray-400 w-48"
              />
              <button 
                type="submit" 
                className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </form>

            {/* Desktop Auth */}
            {user ? (
              <div className="flex items-center space-x-4">
                <span className="text-gray-300 text-sm whitespace-nowrap">{user.email}</span>
                <button
                  onClick={handleLogout}
                  className="bg-wallflix-card border border-gray-700 text-white px-4 py-1.5 rounded-md hover:bg-gray-800 transition-colors text-sm font-medium whitespace-nowrap"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={handleLogin}
                className="bg-wallflix-red text-white px-4 py-1.5 rounded-md hover:bg-red-700 transition-colors text-sm font-medium whitespace-nowrap"
              >
                Sign in with Google
              </button>
            )}
          </div>

          {/* Mobile Right: Hamburger */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-300 hover:text-white focus:outline-none"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Sidebar */}
      <div 
        className={`fixed inset-0 bg-black/90 z-40 transition-opacity duration-300 md:hidden ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setMobileMenuOpen(false)}
      />
      <aside 
        className={`fixed top-0 right-0 w-64 h-full bg-wallflix-card z-50 transform transition-transform duration-300 ease-in-out md:hidden shadow-2xl flex flex-col p-6 ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex justify-between items-center mb-8">
          <span className="text-xl font-bold text-white">Menu</span>
          <button onClick={() => setMobileMenuOpen(false)} className="text-gray-400 hover:text-white">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSearchSubmit} className="relative mb-8">
          <input 
            type="text" 
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-800 text-white rounded pl-4 pr-10 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-wallflix-red placeholder-gray-400"
          />
        </form>

        <div className="flex flex-col gap-4 text-lg">
          <Link to="/" className="text-gray-300 hover:text-white" onClick={() => setMobileMenuOpen(false)}>Home</Link>
          <Link to="/movies" className="text-gray-300 hover:text-white" onClick={() => setMobileMenuOpen(false)}>Movies</Link>
          <Link to="/series" className="text-gray-300 hover:text-white" onClick={() => setMobileMenuOpen(false)}>Web Series</Link>
          <Link to="/genre" className="text-gray-300 hover:text-white" onClick={() => setMobileMenuOpen(false)}>Genre</Link>
          
          <div className="h-px bg-gray-800 w-full my-2"></div>
          
          {user ? (
            <div className="flex flex-col gap-4">
              <span className="text-gray-400 text-sm truncate">{user.email}</span>
              <button
                onClick={() => { handleLogout(); setMobileMenuOpen(false); }}
                className="bg-wallflix-card border border-gray-700 text-white px-4 py-2 rounded-md hover:bg-gray-800 transition-colors text-center font-medium"
              >
                Logout
              </button>
            </div>
          ) : (
            <button
              onClick={() => { handleLogin(); setMobileMenuOpen(false); }}
              className="bg-wallflix-red text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors text-center font-medium"
            >
              Sign in with Google
            </button>
          )}
        </div>
      </aside>
    </>
  );
};

export default Navbar;
