import GenreCard from '../components/GenreCard';

export const genres = [
  { id: 35, name: 'Comedy', emoji: '😂' },
  { id: 18, name: 'Drama', emoji: '🎭' },
  { id: 10749, name: 'Romance', emoji: '💕' },
  { id: 28, name: 'Action', emoji: '💥' },
  { id: 53, name: 'Thriller', emoji: '😰' },
  { id: 12, name: 'Adventure', emoji: '🗺️' },
  { id: 27, name: 'Horror', emoji: '👻' },
  { id: 80, name: 'Crime', emoji: '🔫' },
  { id: 14, name: 'Fantasy', emoji: '🧙' },
  { id: 9648, name: 'Mystery', emoji: '🕵️' },
  { id: 878, name: 'Sci-Fi', emoji: '🚀' },
  { id: 16, name: 'Animation', emoji: '🎨' },
  { id: 10751, name: 'Family', emoji: '👨‍👩‍👧' },
  { id: 99, name: 'Documentary', emoji: '📽️' },
  { id: 36, name: 'History', emoji: '📜' },
];

const Genre = () => {
  return (
    <div className="pt-24 min-h-screen animate-fadeIn">
      <h1 className="text-3xl font-bold px-6 mb-4">Browse by Genre</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 px-6 py-8">
        {genres.map(genre => (
          <GenreCard key={genre.id} id={genre.id} name={genre.name} emoji={genre.emoji} />
        ))}
      </div>
    </div>
  );
};

export default Genre;
