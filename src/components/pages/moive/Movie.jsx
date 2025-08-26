import React, { useEffect, useState } from "react";
import scss from "./Movie.module.scss";
import { useMovieStore } from "../../../store/useMovieStore";
import MoviesCard from "../../../card/MoviesCard";
import Search from "../search/Search";
import { sortOptions } from "../../../constants/constants";
const Movie = () => {
  const { getAllMovies, allMovies, genres, getGenres } = useMovieStore();
  const [sortBy, setSortBy] = useState("popularity.desc");
  const [genreId, setGenreId] = useState(28);

  useEffect(() => {
    getGenres();
  }, []);

  useEffect(() => {
    getAllMovies(genreId, sortBy);
  }, [genreId, sortBy]);

  return (
    <div className={scss.movie}>
      <div className="container">
        <h1>Movie</h1>
        <div className={scss.movieTop}>
          <h3>Explore Movie</h3>
          <div className={scss.selects}>
            <select
              value={genreId}
              onChange={(e) => setGenreId(Number(e.target.value))}
            >
              {genres.map((item) => (
                <option value={item.id} key={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              {sortOptions.map((item, idx) => (
                <option value={item.value} key={idx}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className={scss.list}>
          <Search data={allMovies} />
        </div>
      </div>
    </div>
  );
};

export default Movie;
