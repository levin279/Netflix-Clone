import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Banner from './components/Banner';
import Row from './components/Row';
import SearchResults from './components/SearchResults';
import MovieModal from './components/MovieModal';
import Footer from './components/Footer';
import requests from './api/requests';
import { Toaster } from 'react-hot-toast';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMovie, setSelectedMovie] = useState(null);
  
  // Initialize myList from localStorage
  const [myList, setMyList] = useState(() => {
    const saved = localStorage.getItem('netflix_myList');
    return saved ? JSON.parse(saved) : [];
  });

  // Save to localStorage whenever myList changes
  useEffect(() => {
    localStorage.setItem('netflix_myList', JSON.stringify(myList));
  }, [myList]);

  const handleToggleMyList = (movie) => {
    setMyList((prevList) => {
      const isSaved = prevList.find((m) => m.id === movie.id);
      if (isSaved) {
        return prevList.filter((m) => m.id !== movie.id);
      } else {
        return [movie, ...prevList];
      }
    });
  };

  return (
    <div className="App bg-netflix-dark min-h-screen">
      <Navbar setSearchQuery={setSearchQuery} />
      
      {searchQuery ? (
        <SearchResults 
          searchQuery={searchQuery} 
          myList={myList} 
          onToggleMyList={handleToggleMyList}
          onMovieClick={setSelectedMovie}
        />
      ) : (
        <>
          <Banner myList={myList} onToggleMyList={handleToggleMyList} onMovieClick={setSelectedMovie} />
          
          {myList.length > 0 && (
            <Row 
              title="My List" 
              moviesList={myList} 
              myList={myList} 
              onToggleMyList={handleToggleMyList} 
              onMovieClick={setSelectedMovie}
              isLargeRow 
            />
          )}

          <Row 
            title="NETFLIX ORIGINALS" 
            fetchUrl={requests.fetchNetflixOriginals} 
            myList={myList} 
            onToggleMyList={handleToggleMyList}
            onMovieClick={setSelectedMovie}
            isLargeRow 
          />
          <Row title="Trending Now" fetchUrl={requests.fetchTrending} myList={myList} onToggleMyList={handleToggleMyList} onMovieClick={setSelectedMovie} />
          <Row title="Top Rated" fetchUrl={requests.fetchTopRated} myList={myList} onToggleMyList={handleToggleMyList} onMovieClick={setSelectedMovie} />
          <Row title="Action Movies" fetchUrl={requests.fetchActionMovies} myList={myList} onToggleMyList={handleToggleMyList} onMovieClick={setSelectedMovie} />
          <Row title="Comedy Movies" fetchUrl={requests.fetchComedyMovies} myList={myList} onToggleMyList={handleToggleMyList} onMovieClick={setSelectedMovie} />
          <Row title="Horror Movies" fetchUrl={requests.fetchHorrorMovies} myList={myList} onToggleMyList={handleToggleMyList} onMovieClick={setSelectedMovie} />
          <Row title="Romance Movies" fetchUrl={requests.fetchRomanceMovies} myList={myList} onToggleMyList={handleToggleMyList} onMovieClick={setSelectedMovie} />
          <Row title="Documentaries" fetchUrl={requests.fetchDocumentaries} myList={myList} onToggleMyList={handleToggleMyList} onMovieClick={setSelectedMovie} />
        </>
      )}

      <Footer />
      <Toaster 
        position="bottom-center"
        toastOptions={{
          style: {
            background: '#333',
            color: '#fff',
          },
        }}
      />
      {/* Central Movie Modal */}
      <MovieModal 
        movie={selectedMovie} 
        onClose={() => setSelectedMovie(null)} 
        myList={myList}
        onToggleMyList={handleToggleMyList}
        onMovieClick={setSelectedMovie}
      />
    </div>
  );
}

export default App;
