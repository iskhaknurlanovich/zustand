import React from "react";
import scss from "./RatingCircle.module.scss";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";

const RatingCircle = ({ item, name, color }) => {
  const percentage =
    item && typeof item.vote_average === "number"
      ? item.vote_average.toFixed(1)
      : "0.0";

  return (
    <CircularProgressbar
      value={percentage}
      text={percentage}
      className={scss[name]}
      maxValue={10}
      styles={buildStyles({
        rotation: 3,
        strokeLinecap: "butt",
        pathTransitionDuration: 0.5,
        pathColor:
          percentage > 7
            ? "green"
            : percentage > 5
            ? "orange"
            : percentage > 2
            ? "red"
            : "rgb(137, 25, 0)",
        textColor: color,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      })}
    />
  );
};

export default RatingCircle;
