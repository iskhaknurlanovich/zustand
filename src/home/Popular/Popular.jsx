import React, { useEffect, useState } from "react";
import scss from "./Popular.module.scss";
import { useMovieStore } from "../../store/useMovieStore";
import Carousel from "../../ui/Carousel/Carousel";
import Select from "../../ui/select/Select";
import CardSkeleton from "../../ui/Skeleton/cardSkeleton/CardSkeleton";

const Popular = () => {
  const { getPopular, moviesPopular, loader } = useMovieStore();
  const [value, setValue] = useState(true);

  useEffect(() => {
    getPopular(value);
  }, [value]);
  return (
    <div className={scss.carouselSection}>
      <div className="container">
        <div className={scss.carouselTitle}>
          <h1>What's Popular</h1>
          <Select
            setValue={setValue}
            text1="Movies"
            text2="TV Show"
            mxw="220px"
          />
        </div>
      </div>
      {loader ? (
        <div className="container">
          <div className={scss.skeletons}>
            <CardSkeleton />
            <CardSkeleton />
            <CardSkeleton />
            <CardSkeleton />
            <CardSkeleton />
          </div>
        </div>
      ) : (
        <Carousel data={moviesPopular} />
      )}
    </div>
  );
};

export default Popular;
