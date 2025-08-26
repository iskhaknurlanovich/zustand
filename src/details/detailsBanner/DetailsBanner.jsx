import React, { useState } from "react";
import scss from "./DetailsBanner.module.scss";
import { useMovieStore } from "../../store/useMovieStore";
import RatingCircle from "../../ui/RatingCircle/RatingCircle";
import PlayCircleOutlinedIcon from "@mui/icons-material/PlayCircleOutlined";
import PlayCircleRoundedIcon from "@mui/icons-material/PlayCircleRounded";
import VideosSection from "../videosSection/VideosSection";
import DetailSkeleton from "../../ui/Skeleton/detailSkeleton/DetailSkeleton";
import Loading from "../../ui/loading/Loading";

const DetailsBanner = () => {
  const { cardDetail, loader } = useMovieStore();
  const [modal, setModal] = useState(false);
  const [show, setShow] = useState(300);
  const date = cardDetail.release_date
    ? cardDetail.release_date.slice(0, 4)
    : "";

  const minutes = cardDetail.runtime;
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  const result = `${hours}h ${mins}min`;

  const handleOpenModal = () => {
    setModal(true);
  };
  const handleCloseModal = () => {
    setModal(false);
  };

  return (
    <div className={scss.banner}>
      <img
        className={scss.mainImage}
        src={
          cardDetail.backdrop_path
            ? `https://image.tmdb.org/t/p/original${cardDetail.backdrop_path}`
            : "https://royalfurnituregallery.in/assets/images/fashion/product/55.jpg"
        }
        alt=""
      />
      <div className={scss.info}>
        <img
          className={scss.infoImage}
          src={
            cardDetail.poster_path
              ? `https://image.tmdb.org/t/p/original${cardDetail.poster_path}`
              : "https://royalfurnituregallery.in/assets/images/fashion/product/55.jpg"
          }
          alt=""
        />
        <div className={scss.title}>
          <div className={scss.header}>
            <h1>
              {cardDetail.original_title
                ? cardDetail.original_title
                : "Name Movie"}
              ({date ? date : "000"})
            </h1>
            <p className={scss.tagline}>
              <i>{cardDetail.tagline}</i>
            </p>
          </div>
          <div className={scss.rateTrailer}>
            <RatingCircle item={cardDetail} name="rating2" color="#fff" />
            <div className={scss.playbtn} onClick={handleOpenModal}>
              <svg viewBox="0 0 213.7 213.7">
                <polygon
                  className={scss.triangle}
                  points="73.5,62.5 148.5,105.8 73.5,149.1"
                />
                <circle
                  style={{ cursor: "pointer" }}
                  className={scss.circle}
                  cx="106.8"
                  cy="106.8"
                  r="103.3"
                />
              </svg>
              <span className={scss.textTriler}>Watch Trailer</span>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "10px",
            }}
          >
            <h2>Overview</h2>
            <p className={scss.overview}>
              {cardDetail.overview
                ? cardDetail.overview.slice(0, show)
                : "No data available"}

              {cardDetail.overview &&
                cardDetail.overview.length > 300 &&
                (show <= 300 ? (
                  <span onClick={() => setShow(cardDetail.overview.length)}>
                    <i>Read more...</i>
                  </span>
                ) : (
                  <span onClick={() => setShow(300)}>
                    <i>...Close</i>
                  </span>
                ))}
            </p>
          </div>
          <div className={scss.discription}>
            <h3>
              Status: <span>{cardDetail.status}</span>
            </h3>
            <h3>
              Release Date: <span>{cardDetail.release_date}</span>
            </h3>
            <h3>
              Runtime: <span>{result ? result : "00"}</span>
            </h3>
          </div>
        </div>
      </div>
      {modal ? (
        <div className={scss.modalTreiler}>
          <VideosSection off={modal} setOff={handleCloseModal} />
        </div>
      ) : (
        ""
      )}
    </div>
  );
};

export default DetailsBanner;
