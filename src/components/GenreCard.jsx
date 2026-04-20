import { Link } from 'react-router-dom';

const colorMap = {
  35: 'from-yellow-400 to-orange-500', // Comedy
  18: 'from-blue-600 to-indigo-800', // Drama
  10749: 'from-pink-400 to-rose-600', // Romance
  28: 'from-red-600 to-red-900', // Action
  53: 'from-gray-600 to-gray-900', // Thriller
  12: 'from-green-500 to-emerald-700', // Adventure
  27: 'from-black to-slate-800', // Horror
  80: 'from-slate-700 to-stone-900', // Crime
  14: 'from-purple-500 to-fuchsia-700', // Fantasy
  9648: 'from-indigo-900 to-blue-950', // Mystery
  878: 'from-cyan-600 to-blue-700', // Sci-Fi
  16: 'from-teal-400 to-emerald-500', // Animation
  10751: 'from-yellow-600 to-amber-800', // Family
  99: 'from-stone-500 to-zinc-700', // Documentary
  36: 'from-amber-700 to-orange-900', // History
};

const GenreCard = ({ id, name, emoji }) => {
  const bgGradient = colorMap[id] || 'from-gray-700 to-gray-900';
  return (
    <Link 
      to={`/genre/${id}`}
      className={`bg-gradient-to-br ${bgGradient} rounded-xl h-28 flex flex-col items-center justify-center p-4 hover:scale-105 hover:brightness-125 transition-all duration-200 cursor-pointer shadow-lg`}
    >
      <span className="text-3xl mb-1">{emoji}</span>
      <span className="text-white font-bold text-sm tracking-wide drop-shadow-md">{name}</span>
    </Link>
  );
};

export default GenreCard;
