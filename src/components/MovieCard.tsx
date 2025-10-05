import { Link } from 'react-router-dom';
import { Star, Trash2 } from 'lucide-react';
import { Movie } from '../lib/supabase';

interface MovieCardProps {
  movie: Movie;
  onDelete: (id: string) => void;
}

export default function MovieCard({ movie, onDelete }: MovieCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden transition-transform hover:scale-105 hover:shadow-xl">
      <Link to={`/movie/${movie.id}`}>
        <div className="relative h-96 cursor-pointer">
          <img
            src={movie.poster_url}
            alt={movie.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-2 right-2 bg-black bg-opacity-75 text-yellow-400 px-3 py-1 rounded-full flex items-center gap-1 font-semibold">
            <Star size={16} fill="currentColor" />
            {movie.rating.toFixed(1)}
          </div>
        </div>
      </Link>
      <div className="p-4">
        <Link to={`/movie/${movie.id}`}>
          <h3 className="text-xl font-bold text-gray-900 mb-2 hover:text-blue-600 transition-colors cursor-pointer">
            {movie.title}
          </h3>
        </Link>
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">{movie.description}</p>
        <button
          onClick={(e) => {
            e.preventDefault();
            onDelete(movie.id);
          }}
          className="w-full bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors"
        >
          <Trash2 size={16} />
          Delete
        </button>
      </div>
    </div>
  );
}
