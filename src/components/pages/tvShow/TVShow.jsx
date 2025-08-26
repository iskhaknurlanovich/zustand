import React, { useEffect, useState } from "react";
import scss from "./TVShow.module.scss";
import { useMovieStore } from "../../../store/useMovieStore";
import MoviesCard from "../../../card/MoviesCard";
import Search from "../search/Search";
import { sortOptions } from "../../../constants/constants";

const TVShow = () => {
  const { allTvShows, getTvShowMovies, getTvShowGenres, genres } =
    useMovieStore();
  const [sortBy, setSortBy] = useState("popularity.desc");
  const [genreId, setGenreId] = useState(10759);

  useEffect(() => {
    getTvShowGenres();
  }, []);
  useEffect(() => {
    getTvShowMovies(genreId, sortBy);
  }, [genreId, sortBy]);

  return (
    <div className={scss.tv}>
      <div className="container">
        <h1>TV Show</h1>
        <div className={scss.tvshowTop}>
          <h3>Explore TVShow</h3>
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
          <Search data={allTvShows} />
        </div>
      </div>
    </div>
  );
};

export default TVShow;
