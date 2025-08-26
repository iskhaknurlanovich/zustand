import React, { useEffect, useState } from "react";
import scss from "./HomeBanner.module.scss";
import Img from "../../ui/LazyLoadImage/Img";
import TextWriterWelcome from "../../ui/TextWriterWelcome/TextWriterWelcome";
import { useMovieStore } from "../../store/useMovieStore";
import { useNavigate, useParams } from "react-router-dom";

const HomeBanner = () => {
  const navigate = useNavigate();
  const [value, setValue] = useState("");
  const { getBySearch } = useMovieStore();

  const handleSearch = () => {
    getBySearch(value);
    navigate(`/search/${value}`);
  };

  return (
    <div className={scss.homeBanner}>
      <div className={scss.content}>
        <Img />
        <div className={scss.title}>
          <TextWriterWelcome />
          <div className={scss.search}>
            <p className={scss.paragraf}>
              Millions of movies, TV shows and people to discover. Explore now.
            </p>
            <input
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={({ key }) => (key === "Enter" ? handleSearch() : "")}
              type="text"
              placeholder="Search for a movie or tv show...."
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeBanner;
