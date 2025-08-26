import Skeleton from "@mui/material/Skeleton";
import React from "react";

const BannerSkeleton = () => {
  return (
    <div>
      <Skeleton
        width="100%"
        height={500}
        variant="rectangular"
        style={{
          backgroundColor: "rgba(255, 255, 255, 0.8)",
          borderRadius: "5px",
        }}
      />
    </div>
  );
};

export default BannerSkeleton;
