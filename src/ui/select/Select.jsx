import React, { useEffect, useState } from "react";
import scss from "./Select.module.scss";
import { useMovieStore } from "../../store/useMovieStore";

const Select = ({ text1, text2, mxw, fsz, onClick, setValue }) => {
  const [active, setActive] = useState(true);

  const handleClick = (bool) => {
    setActive(bool);
    if (onClick) onClick(bool);
    setValue(bool);
  };

  return (
    <div className={scss.mainSelectDiv} style={{ maxWidth: mxw }}>
      <div className={scss.mainDiv} style={{ fontSize: fsz }}>
        <div
          className={active === true ? scss.activeDiv : scss.div}
          onClick={() => handleClick(true)}
        >
          {text1}
        </div>
        <div
          className={active === false ? scss.activeDiv : scss.div}
          onClick={() => handleClick(false)}
        >
          {text2}
        </div>
        <span
          className={scss.back}
          style={{
            left: active === true ? 0 : "50%",
          }}
        ></span>
      </div>
    </div>
  );
};

export default Select;
