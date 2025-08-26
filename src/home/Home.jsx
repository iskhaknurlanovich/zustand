import React from "react";
import HomeBanner from "./HomeBanner/HomeBanner";
import Popular from "./Popular/Popular";
import Trend from "./Trend/Trend";
import TopRated from "./TopRated/TopRated";

const Home = () => {
  return (
    <div>
      <HomeBanner />
      <Trend />
      <Popular />
      <TopRated />
    </div>
  );
};

export default Home;
