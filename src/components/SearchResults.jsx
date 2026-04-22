import React, { useState, useEffect } from 'react';
import axios from '../api/axios';
import requests from '../api/requests';
import toast from 'react-hot-toast';
import { Plus, Check } from 'lucide-react';

const base_url = 'https://image.tmdb.org/t/p/w500/';

const SearchResults = ({ searchQuery, myList = [], onToggleMyList, onMovieClick }) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!searchQuery) return;

    async function fetchData() {
      setLoading(true);
      try {
        const request = await axios.get(`${requests.fetchSearch}${encodeURIComponent(searchQuery)}`);
        setMovies(request.data.results);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching search results:", error);
        setLoading(false);
      }
    }
    fetchData();
  }, [searchQuery]);

  const handleClick = (movie) => {
    if (onMovieClick) onMovieClick(movie);
  };

  const handleToggleList = (e, movie) => {
    e.stopPropagation();
    if (onToggleMyList) {
      onToggleMyList(movie);
      const isSaved = myList.find((m) => m.id === movie.id);
      if (isSaved) {
        toast.success('Removed from My List');
      } else {
        toast.success('Added to My List');
      }
    }
  };

  return (
    <div className="pt-32 px-4 md:px-12 text-white min-h-screen">
      <h2 className="text-2xl font-bold mb-6">Search Results for "{searchQuery}"</h2>
      
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="bg-gray-800 animate-pulse rounded-md aspect-[2/3] w-full" />
          ))}
        </div>
      ) : movies.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {movies.map((movie) => {
            if (!movie.poster_path) return null;
            const isSaved = myList.find((m) => m.id === movie.id);

            return (
              <div 
                key={movie.id}
                onClick={() => handleClick(movie)}
                className={`relative group cursor-pointer transition-transform duration-300 hover:scale-105 hover:z-10`}
              >
                <img
                  className="object-cover w-full rounded-md"
                  src={`${base_url}${movie.poster_path}`}
                  alt={movie.name || movie.title}
                />
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button
                    onClick={(e) => handleToggleList(e, movie)}
                    className={`p-1.5 rounded-full border border-white/50 bg-black/50 hover:bg-white hover:text-black transition-colors ${
                      isSaved ? 'text-green-500 hover:text-green-600 border-green-500' : 'text-white'
                    }`}
                  >
                    {isSaved ? <Check size={18} /> : <Plus size={18} />}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-gray-400 mt-10">
          <p>No results found for "{searchQuery}".</p>
          <p>Suggestions:</p>
          <ul className="list-disc ml-6 mt-2">
            <li>Try different keywords</li>
            <li>Looking for a movie or TV show?</li>
            <li>Try using a movie, TV show, or actor title</li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default SearchResults;
