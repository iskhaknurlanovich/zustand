import React, { useEffect, useState } from "react";
import scss from "./Search.module.scss";
import { useMovieStore } from "../../../store/useMovieStore";
import { API_IMAGE } from "../../../api/api";
import RatingCircle from "../../../ui/RatingCircle/RatingCircle";
import { useNavigate, useParams } from "react-router-dom";
import Loading from "../../../ui/loading/Loading";
import { Card } from "@mui/material";
import CardSkeleton from "../../../ui/Skeleton/cardSkeleton/CardSkeleton";
import MoviesCard from "../../../card/MoviesCard";

const Search = ({ data }) => {
  const { searchMovie, getBySearch, loader } = useMovieStore();
  const { movieName } = useParams();
  const [show, setShow] = useState(45);
  const navigate = useNavigate();
  useEffect(() => {
    getBySearch(movieName);
  }, [movieName]);

  const newData = data ? data : searchMovie;

  return (
    <div className={scss.search}>
      <div className="container">
        <div className={scss.searchList}>
          {newData.length > 0 ? (
            <>
              {newData
                ?.slice(0, show)
                .map((item, idx) =>
                  !loader ? (
                    <MoviesCard item={item} key={idx} />
                  ) : (
                    <CardSkeleton key={idx} />
                  )
                )}
              {newData.length <= show ? (
                ""
              ) : (
                <button
                  onClick={() => setShow(show + 60)}
                  style={{
                    background: "blue",
                    color: "white",
                    padding: "10px",
                    borderRadius: "10px",
                  }}
                >
                  Show More
                </button>
              )}
            </>
          ) : (
            <div className={scss.notFound}>
              <h1 style={{ color: "white" }}>None</h1>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
export default Search;
// import React from "react";
// import scss from "./MoviesCard.module.scss";
// import RatingCircle from "../ui/RatingCircle/RatingCircle";
// import { useNavigate } from "react-router-dom";
// import { useMovieStore } from "../store/useMovieStore";

// const MoviesCard = ({ item }) => {
//   const { getDetails, getActors } = useMovieStore();
//   const navigate = useNavigate();
//   const title = item.original_name
//     ? item.original_name.length > 20
//       ? `${item.original_name.slice(0, 20)}...`
//       : item.original_name
//     : item.title.length > 20
//     ? `${item.title.slice(0, 20)}...`
//     : item.title;

//   const handleToCard = () => {
//     getDetails(item.id);
//     getActors(item.id);
//     navigate(`/movie/${item.id}`);
//   };

//   return (
//     <div className={scss.card} onClick={handleToCard}>
//       <img
//         src={`https://image.tmdb.org/t/p/original${item.poster_path}`}
//         alt=""
//       />
//       <RatingCircle item={item} name="rating" color="black" />
//       <div className={scss.cardTitle}>
//         <h1>{title}</h1>
//         <p>{item.release_date ? item.release_date : item.first_air_date}</p>
//       </div>
//     </div>
//   );
// };

// export default MoviesCard;
