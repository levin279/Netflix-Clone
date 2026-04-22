import React, { useState, useEffect } from 'react';
import axios from '../api/axios';
import requests from '../api/requests';

const Banner = ({ myList = [], onToggleMyList }) => {
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const request = await axios.get(requests.fetchNetflixOriginals);
        const results = request.data.results;
        setMovie(
          results[
            Math.floor(Math.random() * results.length)
          ]
        );
        setLoading(false);
      } catch (error) {
        console.error("Error fetching banner movie:", error);
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  function truncate(string, n) {
    return string?.length > n ? string.substr(0, n - 1) + '...' : string;
  }

  if (loading) {
    return <header className="h-[448px] md:h-[600px] w-full bg-gray-800 animate-pulse" />;
  }

  const isSaved = movie ? myList.find((m) => m.id === movie.id) : false;

  return (
    <header
      className="h-[448px] md:h-[600px] text-white object-contain relative transition-all duration-500"
      style={{
        backgroundSize: 'cover',
        backgroundImage: `url("https://image.tmdb.org/t/p/original/${movie?.backdrop_path}")`,
        backgroundPosition: 'center center',
      }}
    >
      <div className="ml-8 pt-36 md:pt-48 h-[190px] md:h-[250px] relative z-10 w-full max-w-xl">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold pb-2 mb-4 drop-shadow-md">
          {movie?.title || movie?.name || movie?.original_name}
        </h1>
        
        <div className="flex space-x-3 mb-4">
          <button 
            className="cursor-pointer text-black outline-none border-none font-bold rounded px-8 py-2 bg-white hover:bg-gray-300 transition-all shadow-md flex items-center justify-center"
            onClick={() => console.log('Redirecting to player...')}
          >
            Play
          </button>
          <button 
            onClick={() => onToggleMyList && movie && onToggleMyList(movie)}
            className="cursor-pointer text-white outline-none border-none font-bold rounded px-8 py-2 bg-[rgba(51,51,51,0.5)] hover:bg-black transition-all shadow-md"
          >
            {isSaved ? 'Remove from List' : 'My List'}
          </button>
        </div>
        
        <h1 className="w-full text-sm md:text-base font-semibold leading-snug pt-4 drop-shadow-lg max-w-[45rem]">
          {truncate(movie?.overview, 150)}
        </h1>
      </div>

      <div className="absolute bottom-0 h-32 w-full bg-gradient-to-t from-netflix-dark to-transparent z-0" />
    </header>
  );
};

export default Banner;
