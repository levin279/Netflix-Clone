import React, { useState, useEffect } from 'react';
import { Search, Bell } from 'lucide-react';

const Navbar = ({ setSearchQuery }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 0) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleSearchChange = (e) => {
    setInputValue(e.target.value);
    setSearchQuery(e.target.value);
  };

  return (
    <div className={`fixed top-0 w-full z-50 transition-colors duration-300 ${
      isScrolled ? 'bg-netflix-black' : 'bg-gradient-to-b from-black/70 to-transparent'
    }`}>
      {/* Main Navbar */}
      <nav className="flex justify-between items-center px-4 md:px-12 py-4">
        <div className="flex items-center space-x-8">
          <h1 
            className="text-netflix-red text-2xl md:text-4xl font-bold cursor-pointer uppercase tracking-wider"
            onClick={() => {
              setSearchQuery('');
              setInputValue('');
              setSearchOpen(false);
            }}
          >
            StreamPulse
          </h1>
          <ul className="hidden md:flex space-x-4 text-sm text-gray-300 font-semibold">
            <li className="cursor-pointer text-white hover:text-gray-300 transition-colors">Home</li>
            <li className="cursor-pointer hover:text-gray-300 transition-colors">TV Shows</li>
            <li className="cursor-pointer hover:text-gray-300 transition-colors">Movies</li>
            <li className="cursor-pointer hover:text-gray-300 transition-colors">New & Popular</li>
            <li className="cursor-pointer hover:text-gray-300 transition-colors">My List</li>
          </ul>
        </div>

        <div className="flex items-center space-x-6 text-white">
          {/* Search Toggle */}
          <div className="flex items-center">
            {searchOpen ? (
              <div className="flex items-center bg-black/60 border border-white p-1 px-2 rounded transition-all duration-300">
                <Search className="w-4 h-4 mr-2" />
                <input 
                  type="text" 
                  placeholder="Titles, people, genres" 
                  value={inputValue}
                  onChange={handleSearchChange}
                  className="bg-transparent text-sm text-white focus:outline-none w-32 md:w-56"
                  autoFocus
                  onBlur={() => {
                    if (!inputValue) setSearchOpen(false);
                  }}
                />
              </div>
            ) : (
              <Search 
                className="w-5 h-5 cursor-pointer hover:text-gray-300 transition-colors" 
                onClick={() => setSearchOpen(true)}
              />
            )}
          </div>
          
          <span className="hidden md:inline text-sm cursor-pointer hover:text-gray-300 transition-colors">Kids</span>
          <Bell className="w-5 h-5 cursor-pointer hover:text-gray-300 transition-colors" />
          <div className="w-8 h-8 rounded bg-gray-600 overflow-hidden cursor-pointer">
            <img src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png" alt="User Profile" className="w-full h-full object-cover" />
          </div>
        </div>
      </nav>

      {/* Sub-header (Genre Navigation) */}
      <div className="flex items-center space-x-6 px-4 md:px-12 pb-3 text-white">
        <h2 className="text-xl md:text-2xl font-bold">Movies</h2>
        <div className="hidden md:flex items-center space-x-4 border border-gray-600 px-3 py-1 bg-black/50 cursor-pointer hover:bg-white/10 transition-colors">
          <span className="text-sm font-semibold">Genres</span>
          <span className="text-[10px]">▼</span>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
