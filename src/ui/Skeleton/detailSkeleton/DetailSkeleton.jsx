import Skeleton from "@mui/material/Skeleton";
import React from "react";

const DetailSkeleton = ({ bool }) => {
  return (
    <div
      style={{
        width: "100%",
        padding: "60px 40px",
        display: "flex",
        gap: "40px",
      }}
    >
      <Skeleton
        width={350}
        height={500}
        variant="rectangular"
        style={{
          backgroundColor: "rgba(169, 169, 169, 0.38)",
          borderRadius: "10px",
        }}
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "50px",
        }}
      >
        <Skeleton
          width={400}
          height={40}
          variant="rectangular"
          style={{
            backgroundColor: "rgba(169, 169, 169, 0.38)",
            borderRadius: "3px",
          }}
        />
        {bool ? (
          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            <Skeleton
              width={80}
              height={80}
              variant="rectangular"
              style={{
                backgroundColor: "rgba(169, 169, 169, 0.38)",
                borderRadius: "50%",
              }}
            />
            <Skeleton
              width={80}
              height={80}
              variant="rectangular"
              style={{
                backgroundColor: "rgba(169, 169, 169, 0.38)",
                borderRadius: "50%",
              }}
            />
            <Skeleton
              width={100}
              height={20}
              variant="rectangular"
              style={{
                backgroundColor: "rgba(169, 169, 169, 0.38)",
                borderRadius: "3px",
              }}
            />
          </div>
        ) : (
          ""
        )}
        <Skeleton
          width={110}
          height={25}
          variant="rectangular"
          style={{
            backgroundColor: "rgba(169, 169, 169, 0.38)",
            borderRadius: "3px",
          }}
        />
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <Skeleton
            width={800}
            height={15}
            variant="rectangular"
            style={{
              backgroundColor: "rgba(169, 169, 169, 0.38)",
              borderRadius: "3px",
            }}
          />
          <Skeleton
            width={700}
            height={15}
            variant="rectangular"
            style={{
              backgroundColor: "rgba(169, 169, 169, 0.38)",
              borderRadius: "3px",
            }}
          />
          <Skeleton
            width={500}
            height={15}
            variant="rectangular"
            style={{
              backgroundColor: "rgba(169, 169, 169, 0.38)",
              borderRadius: "3px",
            }}
          />
          <Skeleton
            width={600}
            height={15}
            variant="rectangular"
            style={{
              backgroundColor: "rgba(169, 169, 169, 0.38)",
              borderRadius: "3px",
            }}
          />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <Skeleton
            width={400}
            height={15}
            variant="rectangular"
            style={{
              backgroundColor: "rgba(169, 169, 169, 0.38)",
              borderRadius: "3px",
            }}
          />
          <Skeleton
            width={700}
            height={15}
            variant="rectangular"
            style={{
              backgroundColor: "rgba(169, 169, 169, 0.38)",
              borderRadius: "3px",
            }}
          />
          <Skeleton
            width={500}
            height={15}
            variant="rectangular"
            style={{
              backgroundColor: "rgba(169, 169, 169, 0.38)",
              borderRadius: "3px",
            }}
          />
          <Skeleton
            width={600}
            height={15}
            variant="rectangular"
            style={{
              backgroundColor: "rgba(169, 169, 169, 0.38)",
              borderRadius: "3px",
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default DetailSkeleton;
