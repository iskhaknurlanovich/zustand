import React from "react";
import scss from "./Loading.module.scss";

const Loading = () => {
  return (
    <div className={scss.load}>
      <div className={scss.loading}></div>;
    </div>
  );
};

export default Loading;
