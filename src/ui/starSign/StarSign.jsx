import React, { useState } from "react";
import scss from "./StarSign.module.scss";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import StarIcon from "@mui/icons-material/Star";
import { useAuth } from "../../store/useAuthentication";

const StarSign = () => {
  const [star, setStar] = useState(false);
  const { user } = useAuth();

  return user ? (
    <abbr title="В избранное">
      <div className={scss.star} onClick={() => setStar(!star)}>
        {star ? (
          <StarBorderIcon className={scss.sign} />
        ) : (
          <StarIcon className={scss.sign} />
        )}
      </div>
    </abbr>
  ) : (
    ""
  );
};
export default StarSign;
