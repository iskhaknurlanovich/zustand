import React, { useEffect } from "react";
import scss from "./Cast.module.scss";
import { useMovieStore } from "../../store/useMovieStore";
import { API_IMAGE } from "../../api/api";
import { Link } from "react-router-dom";

const Cast = () => {
  const { cardActors } = useMovieStore();

  return (
    <div className={scss.cast}>
      <div className="container">
        <div className={scss.actors}>
          {cardActors.map((item, idx) => (
            <Link key={idx} to={`/actor/${item.id}`}>
              <div className={scss.actor} key={idx}>
                <img
                  src={
                    item.profile_path
                      ? `${API_IMAGE}/${item.profile_path}`
                      : "https://cdn-icons-png.flaticon.com/512/6542/6542931.png"
                  }
                  alt={item.name || "actor"}
                />
                <div className={scss.title}>
                  <h2>
                    {item.character && item.character.length >= 9
                      ? `${item.character.slice(0, 8)}...`
                      : item.character}
                  </h2>
                  <p>{item.name}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Cast;
