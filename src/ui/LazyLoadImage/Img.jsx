import React, { useEffect, useMemo } from "react";
import { useMovieStore } from "../../store/useMovieStore";
import { LazyLoadImage } from "react-lazy-load-image-component";
import BannerSkeleton from "../Skeleton/bannerSkeleton/BannerSkeleton";

const Img = () => {
  const { moviesBanner, getBanner, loader } = useMovieStore();
  useEffect(() => {
    getBanner();
  }, []);
  const randomIndex = useMemo(() => {
    if (moviesBanner.length === 0) return;
    const randomNum = Math.floor(Math.random() * 19);
    return moviesBanner[randomNum];
  }, [moviesBanner]);

  if (!randomIndex) return;

  return !loader ? (
    <div>
      <LazyLoadImage
        style={{
          objectFit: "cover",
          objectPosition: "center",
        }}
        alt="mainImage"
        height="500px"
        width="100%"
        src={`https://image.tmdb.org/t/p/original${randomIndex.backdrop_path}`}
      />
    </div>
  ) : (
    <BannerSkeleton />
  );
};

export default Img;
