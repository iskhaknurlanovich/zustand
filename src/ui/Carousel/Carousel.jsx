import scss from "./Carousel.module.scss";
import MoviesCard from "../../card/MoviesCard";
import {
  BsFillArrowLeftCircleFill,
  BsFillArrowRightCircleFill,
} from "react-icons/bs";
import { useRef, useState } from "react";
import CardSkeleton from "../Skeleton/cardSkeleton/CardSkeleton";
import { useMovieStore } from "../../store/useMovieStore";

const Carousel = ({ data }) => {
  const carouselRef = useRef();
  const [show, setShow] = useState(0);

  function scroll(value) {
    const container = carouselRef.current;
    const amount =
      value === "left"
        ? container.scrollLeft - (container.offsetWidth + 20)
        : container.scrollLeft + (container.offsetWidth + 20);
    container.scrollTo({ left: amount, behavior: "smooth" });
    setShow(amount);
  }

  return (
    <div className={scss.carousel}>
      <div className={scss.wrapper}>
        {show > 0 ? (
          <BsFillArrowLeftCircleFill
            onClick={() => scroll("left")}
            className={`${scss.arrow} ${scss.left}`}
          />
        ) : (
          ""
        )}
        {show < 3300 ? (
          <BsFillArrowRightCircleFill
            onClick={() => scroll("rigth")}
            className={`${scss.arrow} ${scss.right}`}
          />
        ) : (
          ""
        )}
        <div ref={carouselRef} className={scss.carouselItems}>
          {data ? (
            data.map((item, index) => <MoviesCard item={item} key={index} />)
          ) : (
            <>
              <CardSkeleton />
              <CardSkeleton />
              <CardSkeleton />
              <CardSkeleton />
              <CardSkeleton />
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Carousel;
