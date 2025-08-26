import React from "react";
import scss from "./MoviesCard.module.scss";
import RatingCircle from "../ui/RatingCircle/RatingCircle";
import { useNavigate } from "react-router-dom";
import { useMovieStore } from "../store/useMovieStore";
import StarSign from "../ui/starSign/StarSign";

const MoviesCard = ({ item }) => {
  const { getDetails, getActors, getTvActors, getTvDetails } = useMovieStore();
  const navigate = useNavigate();

  const title = item.original_name
    ? item.original_name.length > 20
      ? `${item.original_name.slice(0, 20)}...`
      : item.original_name
    : item.title.length > 20
    ? `${item.title.slice(0, 20)}...`
    : item.title;

  const handleToCard = () => {
    const isMovie = !!item.title && !item.name;
    const type = isMovie ? "movie" : "tv";

    getDetails(item.id);
    getActors(item.id);
    navigate(`/${type}/${item.id}`, { state: { type } });
  };

  return (
    <div className={scss.card} onClick={handleToCard}>
      <div className={scss.star}>
        <StarSign />
      </div>
      <img
        src={`https://image.tmdb.org/t/p/original${item.poster_path}`}
        alt=""
      />
      <RatingCircle item={item} name="rating" color="black" />
      <div className={scss.cardTitle}>
        <h1>{title}</h1>
        <p>{item.release_date ? item.release_date : item.first_air_date}</p>
      </div>
    </div>
  );
};
export default MoviesCard;
