import { useEffect, useState } from 'react';
import { Film } from 'lucide-react';
import MovieList from '../components/MovieList';
import Filter from '../components/Filter';
import AddMovie from '../components/AddMovie';
import { supabase, Movie } from '../lib/supabase';

export default function Home() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [titleFilter, setTitleFilter] = useState('');
  const [ratingFilter, setRatingFilter] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('movies')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching movies:', error);
    } else {
      setMovies(data || []);
    }
    setLoading(false);
  };

  const handleAddMovie = async (movieData: {
    title: string;
    description: string;
    poster_url: string;
    rating: number;
    trailer_url: string;
  }) => {
    const { error } = await supabase.from('movies').insert([movieData]);

    if (error) {
      console.error('Error adding movie:', error);
      alert('Failed to add movie. Please try again.');
    } else {
      fetchMovies();
    }
  };

  const handleDeleteMovie = async (id: string) => {
    const { error } = await supabase.from('movies').delete().eq('id', id);

    if (error) {
      console.error('Error deleting movie:', error);
      alert('Failed to delete movie. Please try again.');
    } else {
      fetchMovies();
    }
  };

  const filteredMovies = movies.filter((movie) => {
    const matchesTitle = movie.title
      .toLowerCase()
      .includes(titleFilter.toLowerCase());
    const matchesRating =
      !ratingFilter || movie.rating >= parseFloat(ratingFilter);
    return matchesTitle && matchesRating;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Film size={48} className="text-blue-600" />
            <h1 className="text-5xl font-bold text-gray-900">My Movie Collection</h1>
          </div>
          <p className="text-gray-600 text-lg">
            Discover and manage your favorite movies
          </p>
        </header>

        <Filter
          titleFilter={titleFilter}
          ratingFilter={ratingFilter}
          onTitleChange={setTitleFilter}
          onRatingChange={setRatingFilter}
        />

        {loading ? (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg">Loading movies...</p>
          </div>
        ) : (
          <MovieList movies={filteredMovies} onDelete={handleDeleteMovie} />
        )}

        <AddMovie onAdd={handleAddMovie} />
      </div>
    </div>
  );
}
