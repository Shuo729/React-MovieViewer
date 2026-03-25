import { useState, useEffect } from 'react';
import './App.css';

const API_KEY = '797fffe5976d4b1a4e065f6d9feed8f0';
const API_BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

function App() {
  const [movies, setMovies] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('');
  const [totalPages, setTotalPages] = useState(1);

useEffect(() => {
    const fetchMovies = async () => {
      let url = '';
      
      if (searchTerm) {
        url = `${API_BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(searchTerm)}&page=${currentPage}`;
      } else {
        const sortQuery = sortBy ? `&sort_by=${sortBy}` : '';
        url = `${API_BASE_URL}/discover/movie?api_key=${API_KEY}${sortQuery}&page=${currentPage}`;
      }

      try {
        const response = await fetch(url);
        const data = await response.json();
        
        setMovies(data.results || []);
        
        if (currentPage === 1) {
          setTotalPages(data.total_pages || 1);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchMovies();
  }, [currentPage, searchTerm, sortBy]);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleSort = (e) => {
    setSortBy(e.target.value);
    setCurrentPage(1);
  };

  const changePage = (direction) => {
    setCurrentPage(prev => prev + direction);
    window.scrollTo(0, 0);
  };

  return (
    <div className="App">
      <header>
        <h1>Movie Explorer</h1>
      </header>

      <div className="controls">
        <input 
          type="text" 
          id="search-bar" 
          placeholder="Search for a movie..." 
          value={searchTerm}
          onChange={handleSearch}
        />
        <select id="sort-bar" value={sortBy} onChange={handleSort}>
          <option value="">Sort By</option>
          <option value="release_date.asc">Release Date (Asc)</option>
          <option value="release_date.desc">Release Date (Desc)</option>
          <option value="vote_average.asc">Rating (Asc)</option>
          <option value="vote_average.desc">Rating (Desc)</option>
        </select>
      </div>

      <main id="movies-container">
        {movies.map(movie => {
          const posterPath = movie.poster_path 
            ? IMAGE_BASE_URL + movie.poster_path 
            : 'https://via.placeholder.com/500x750?text=No+Poster';

          return (
            <div key={movie.id} className="movie-card">
              <img src={posterPath} alt={movie.title} />
              <div className="movie-info">
                <h3>{movie.title}</h3>
                <p>Release Date: {movie.release_date || 'N/A'}</p>
                <p>Rating: {movie.vote_average}</p>
              </div>
            </div>
          );
        })}
      </main>

      <div className="pagination-container">
        <button 
          id="prev-btn" 
          onClick={() => changePage(-1)} 
          disabled={currentPage === 1}
        >
          Previous
        </button>
        <span id="page-info">Page {currentPage} of {totalPages}</span>
        <button 
          id="next-btn" 
          onClick={() => changePage(1)} 
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default App;