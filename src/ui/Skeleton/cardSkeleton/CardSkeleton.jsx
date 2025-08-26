import React from "react";
import Skeleton from "@mui/material/Skeleton";

const CardSkeleton = () => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        position: "relative",
      }}
    >
      <Skeleton
        variant="rectangular"
        width={215}
        height={300}
        style={{
          backgroundColor: "rgba(169, 169, 169, 0.38)",
          borderRadius: "5px",
        }}
      />
      <Skeleton
        variant="rectangular"
        width={150}
        height={15}
        style={{
          backgroundColor: "rgba(169, 169, 169, 0.38)",
          borderRadius: "3px",
        }}
      />
      <Skeleton
        variant="rectangular"
        width={70}
        height={10}
        style={{
          backgroundColor: "rgba(169, 169, 169, 0.38)",
          borderRadius: "3px",
        }}
      />
    </div>
  );
};

export default CardSkeleton;
