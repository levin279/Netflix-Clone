import React, { useState, useEffect } from 'react';
import YouTube from 'react-youtube';
import movieTrailer from 'movie-trailer';
import { X, Star, Plus, Check } from 'lucide-react';
import toast from 'react-hot-toast';
import axios from '../api/axios';

const MovieModal = ({ movie, onClose, myList = [], onToggleMyList, onMovieClick }) => {
  const [trailerUrl, setTrailerUrl] = useState('');
  const [similarMovies, setSimilarMovies] = useState([]);
  const [trailerLoaded, setTrailerLoaded] = useState(false);

  // Scroll locking & Escape key listener
  useEffect(() => {
    if (!movie) return;

    document.body.style.overflow = 'hidden';
    
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [movie, onClose]);

  useEffect(() => {
    if (movie) {
      setTrailerLoaded(false); // Reset loading state
      
      // Fetch Trailer
      movieTrailer(movie?.name || movie?.title || movie?.original_name || '')
        .then((url) => {
          if (url) {
            const urlParams = new URLSearchParams(new URL(url).search);
            setTrailerUrl(urlParams.get('v'));
          } else {
            setTrailerUrl('');
          }
        })
        .catch((error) => {
          console.error(error);
          setTrailerUrl('');
        });

      // Fetch Similar Movies
      const fetchSimilar = async () => {
        try {
          const mediaType = movie.media_type || (movie.first_air_date ? 'tv' : 'movie');
          const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
          const url = `/${mediaType}/${movie.id}/similar?api_key=${API_KEY}&language=en-US&page=1`;
          const request = await axios.get(url);
          setSimilarMovies(request.data.results.slice(0, 6)); // Display up to 6
        } catch (error) {
          console.error("Error fetching similar movies:", error);
        }
      };
      fetchSimilar();
    }
  }, [movie]);

  if (!movie) return null;

  const opts = {
    height: '390',
    width: '100%',
    playerVars: {
      autoplay: 1,
    },
  };

  const isSaved = myList.find((m) => m.id === movie.id);

  const handleToggleList = (e) => {
    e.stopPropagation();
    if (onToggleMyList) {
      onToggleMyList(movie);
      if (isSaved) {
        toast.success('Removed from My List');
      } else {
        toast.success('Added to My List');
      }
    }
  };

  const getRatingColor = (rating) => {
    if (!rating) return 'text-gray-400';
    if (rating >= 7.0) return 'text-green-500';
    if (rating >= 5.0) return 'text-orange-500';
    return 'text-netflix-red';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto pt-24 pb-24">
      {/* Blurred Backdrop */}
      <div 
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="relative w-full max-w-4xl bg-[#181818] rounded-xl shadow-2xl overflow-hidden z-10 transform transition-all my-auto max-h-[90vh] flex flex-col">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-20 bg-[#181818] hover:bg-white text-white hover:text-black rounded-full p-2 transition-colors cursor-pointer shadow-lg"
        >
          <X size={24} />
        </button>

        {/* Scrollable Container */}
        <div className="overflow-y-auto hide-scrollbar w-full flex-grow">
          
          {/* Video Section or Poster Fallback */}
          <div className="w-full relative bg-black aspect-video flex-shrink-0">
            {trailerUrl ? (
              <>
                {!trailerLoaded && (
                  <div className="absolute inset-0 flex items-center justify-center bg-gray-900 animate-pulse z-10">
                    <div className="w-12 h-12 border-4 border-netflix-red border-t-transparent rounded-full animate-spin"></div>
                  </div>
                )}
                <YouTube 
                  videoId={trailerUrl} 
                  opts={opts} 
                  className={`w-full h-full absolute inset-0 transition-opacity duration-500 ${trailerLoaded ? 'opacity-100' : 'opacity-0'}`} 
                  onReady={() => setTrailerLoaded(true)}
                />
              </>
            ) : (
              <div 
                className="w-full h-full absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: `url("https://image.tmdb.org/t/p/original/${movie?.backdrop_path || movie?.poster_path}")`,
                }}
              >
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <span className="text-white/70 text-lg">Trailer not available</span>
                </div>
              </div>
            )}
            <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-[#181818] to-transparent pointer-events-none z-10" />
          </div>

          {/* Details Section */}
          <div className="px-8 pb-10 pt-4 text-white">
            <div className="flex justify-between items-start mb-6 gap-4">
              <h2 className="text-3xl md:text-4xl font-bold">{movie?.title || movie?.name || movie?.original_name}</h2>
              <button
                onClick={handleToggleList}
                className={`flex-shrink-0 p-3 rounded-full border-2 transition-colors ${
                  isSaved 
                    ? 'border-green-500 text-green-500 hover:bg-green-500 hover:text-white' 
                    : 'border-white/50 text-white hover:bg-white hover:text-black hover:border-white'
                }`}
              >
                {isSaved ? <Check size={24} /> : <Plus size={24} />}
              </button>
            </div>

            <div className="flex items-center space-x-6 mb-6 text-sm md:text-base text-gray-300 font-semibold">
              <div className={`flex items-center ${getRatingColor(movie?.vote_average)}`}>
                <Star size={18} className="mr-1 fill-current" />
                <span>{movie?.vote_average ? (movie.vote_average * 10).toFixed(0) : 'NR'}% Match</span>
              </div>
              <span>{movie?.release_date || movie?.first_air_date}</span>
              <span className="border border-gray-500 px-2 rounded text-xs">HD</span>
            </div>

            <p className="text-gray-200 leading-relaxed text-sm md:text-base mb-10 max-w-3xl">
              {movie?.overview}
            </p>

            {/* More Like This Section */}
            {similarMovies.length > 0 && (
              <div>
                <h3 className="text-xl md:text-2xl font-bold mb-6 text-white">More Like This</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {similarMovies.map((similar) => (
                    similar.backdrop_path && (
                      <div 
                        key={similar.id} 
                        className="bg-[#2f2f2f] rounded overflow-hidden cursor-pointer hover:scale-105 transition-transform duration-300"
                        onClick={() => {
                          if (onMovieClick) {
                            // Update modal to new movie
                            onMovieClick(similar);
                            // Scroll modal to top
                            document.querySelector('.hide-scrollbar')?.scrollTo({top: 0, behavior: 'smooth'});
                          }
                        }}
                      >
                        <img 
                          src={`https://image.tmdb.org/t/p/w500/${similar.backdrop_path}`} 
                          alt={similar.name || similar.title}
                          className="w-full h-28 md:h-36 object-cover"
                        />
                        <div className="p-4">
                          <h4 className="font-bold text-sm truncate mb-2">
                            {similar?.title || similar?.name || similar?.original_name}
                          </h4>
                          <div className="flex items-center justify-between text-xs text-gray-400">
                            <span className={getRatingColor(similar?.vote_average)}>
                              {similar?.vote_average ? (similar.vote_average * 10).toFixed(0) : 'NR'}% Match
                            </span>
                            <span>{similar?.release_date?.substring(0,4) || similar?.first_air_date?.substring(0,4)}</span>
                          </div>
                        </div>
                      </div>
                    )
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieModal;
