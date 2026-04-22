import React, { useState, useEffect } from 'react';
import axios from '../api/axios';
import toast from 'react-hot-toast';
import { Plus, Check } from 'lucide-react';

const base_url = 'https://image.tmdb.org/t/p/original/';

const Row = ({ title, fetchUrl, isLargeRow = false, moviesList, myList = [], onToggleMyList, onMovieClick }) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (moviesList) {
      setMovies(moviesList);
      setLoading(false);
      return;
    }

    async function fetchData() {
      try {
        const request = await axios.get(fetchUrl);
        setMovies(request.data.results);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching row data:", error);
        setLoading(false);
      }
    }
    fetchData();
  }, [fetchUrl, moviesList]);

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
    <div className="ml-4 md:ml-8 my-16 text-white relative z-0">
      <h2 className="text-xl md:text-2xl font-bold mb-4">{title}</h2>

      <div className="row__posters flex overflow-y-hidden overflow-x-scroll p-4 -ml-4 scroll-smooth">
        {loading
          ? [...Array(10)].map((_, i) => (
              <div
                key={i}
                className={`bg-gray-800 animate-pulse rounded-md flex-shrink-0 mr-2 md:mr-4 ${
                  isLargeRow
                    ? 'w-[166px] md:w-[233px] h-[250px] md:h-[350px]'
                    : 'w-[177px] md:w-[266px] h-[100px] md:h-[150px]'
                }`}
              />
            ))
          : movies.map((movie) => {
              const isSaved = myList.find((m) => m.id === movie.id);
              
              if (!isLargeRow && !movie.backdrop_path && !movie.poster_path) return null;
              if (isLargeRow && !movie.poster_path) return null;

              return (
                <div
                  key={movie.id}
                  onClick={() => handleClick(movie)}
                  className={`relative group flex-shrink-0 transition-transform duration-300 mr-2 md:mr-4 rounded-md cursor-pointer hover:scale-110 hover:z-10 ${
                    isLargeRow
                      ? 'w-[166px] md:w-[233px] h-[250px] md:h-[350px]'
                      : 'w-[177px] md:w-[266px] h-[100px] md:h-[150px]'
                  }`}
                >
                  <img
                    className="object-cover w-full h-full rounded-md"
                    src={`${base_url}${
                      isLargeRow ? movie.poster_path : movie.backdrop_path || movie.poster_path
                    }`}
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
    </div>
  );
};

export default Row;
