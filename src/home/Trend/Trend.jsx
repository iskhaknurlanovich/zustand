import React, { useEffect, useState } from "react";
import scss from "./Trend.module.scss";
import Carousel from "../../ui/Carousel/Carousel";
import { useMovieStore } from "../../store/useMovieStore";
import Select from "../../ui/select/Select";
import CardSkeleton from "../../ui/Skeleton/cardSkeleton/CardSkeleton";

const Trend = () => {
  const { moviesTrending, getTrending, loader } = useMovieStore();
  const [value, setValue] = useState(true);

  useEffect(() => {
    getTrending(value);
  }, [value]);
  return (
    <div className={scss.carouselSection}>
      <div className="container">
        <div className={scss.carouselTitle}>
          <h1>Trending</h1>
          <Select setValue={setValue} text1="Day" text2="Week" mxw="200px" />
        </div>
      </div>
      {!loader ? (
        <Carousel data={moviesTrending} />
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

export default Trend;
