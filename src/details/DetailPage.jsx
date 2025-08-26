import React, { useEffect } from "react";
import DetailsBanner from "./detailsBanner/DetailsBanner";
import Cast from "./cast/Cast";
import Carousels from "./carousels/Carousels";
import VideosSection from "./videosSection/VideosSection";
import { useMovieStore } from "../store/useMovieStore";
import Loading from "../ui/loading/Loading";
import { useLocation, useParams } from "react-router-dom";

const DetailPage = () => {
  const { getActors, getDetails } = useMovieStore();
  const { id } = useParams();
  const location = useLocation();
  const type = location.state?.type;

  useEffect(() => {
    getDetails(id, type);
    getActors(id, type);
  }, [id, type]);
  window.scrollTo(0, 0);
  return (
    <div>
      <>
        <DetailsBanner />
        <Cast />
        <Carousels />
      </>
    </div>
  );
};

export default DetailPage;
