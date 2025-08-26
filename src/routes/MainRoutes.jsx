import React from "react";
import { Route, Routes } from "react-router-dom";
import { authRoutes, routes } from "../constants/navHeader";

const MainRoutes = () => {
  return (
    <Routes>
      {routes.map((item, idx) => (
        <Route path={item.link} element={item.element} key={idx} />
      ))}
      {authRoutes.map((item, idx) => (
        <Route path={item.link} element={item.element} key={idx} />
      ))}
    </Routes>
  );
};

export default MainRoutes;
