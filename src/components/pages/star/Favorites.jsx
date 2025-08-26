import React from "react";
import { useMovieStore } from "../../../store/useMovieStore";
import MoviesCard from "../../../card/MoviesCard";

const Favorites = () => {
  const { data } = useMovieStore();
  return (
    <div className={scss.star}>
      <div className="container">
        <div className={scss.favorites}>
          <div className={scss.list}>
            {data?.map((item, idx) => (
              <MoviesCard item={item} key={idx} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Favorites;
