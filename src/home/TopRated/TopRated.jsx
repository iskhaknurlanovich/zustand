import React, { useEffect, useState } from "react";
import scss from "./TopRated.module.scss";
import { useMovieStore } from "../../store/useMovieStore";
import Select from "../../ui/select/Select";
import Carousel from "../../ui/Carousel/Carousel";
import CardSkeleton from "../../ui/Skeleton/cardSkeleton/CardSkeleton";

const TopRated = () => {
  const { getTopRated, moviesTopRated, loader } = useMovieStore();
  const [value, setValue] = useState(true);

  useEffect(() => {
    getTopRated(value);
  }, [value]);
  return (
    <div className={scss.carouselSection}>
      <div className="container">
        <div className={scss.carouselTitle}>
          <h1>Top Rated</h1>
          <Select
            setValue={setValue}
            text1="Movies"
            text2="TV Show"
            mxw="220px"
          />
        </div>
      </div>
      {!loader ? (
        <Carousel data={moviesTopRated} />
      ) : (
        <div className="container">
          <div className={scss.skeletons}>
            <CardSkeleton />
            <CardSkeleton />
            <CardSkeleton />
            <CardSkeleton />
            <CardSkeleton />
          </div>
        </div>
      )}
    </div>
  );
};

export default TopRated;
