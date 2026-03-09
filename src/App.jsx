// src/App.jsx
import React, { useEffect, useState } from "react";
import Pagination from "./Component/Pagination";
import "./App.css";

const API_KEY = "f566aa84ce70a6f45ff456d303c90ffa";
const IMAGE_URL = "https://image.tmdb.org/t/p/w200";

function App() {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const moviesPerPage = 3;

  useEffect(() => {
    let url = "";

    // 🔹 If search bar is empty → show popular movies
    if (searchTerm === "") {
      url = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&page=${currentPage}`;
    }
    // 🔹 If user types movie name → search that movie
    else {
      url = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${searchTerm}&page=${currentPage}`;
    }

    fetch(url)
      .then((res) => res.json())
      .then((data) => setMovies(data.results));
  }, [searchTerm, currentPage]);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <div className="container">
      <h2>🎬 Pagination App</h2>

      {/* ✅ SEARCH BAR ON TOP OF MOVIES */}
      <input
        type="text"
        placeholder="Search movie..."
        className="search-bar"
        value={searchTerm}
        onChange={(e) => {
          setSearchTerm(e.target.value);
          setCurrentPage(1); // reset to page 1 when searching
        }}
      />

      {/* ✅ MOVIES DISPLAY */}
      <div className="movie-grid">
        {movies.map((movie) => (
          <div key={movie.id} className="movie-card">
            <img
              src={
                movie.poster_path
                  ? IMAGE_URL + movie.poster_path
                  : "https://via.placeholder.com/200"
              }
              alt={movie.title}
            />
            <p>{movie.title}</p>
          </div>
        ))}
      </div>

      {/* ✅ PAGINATION */}
      <Pagination
        moviesPerPage={moviesPerPage}
        totalMovies={movies.length}
        paginate={paginate}
        currentPage={currentPage}
      />
    </div>
  );
}

export default App;
