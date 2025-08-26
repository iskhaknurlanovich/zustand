import React, { useState } from "react";
import scss from "./Header.module.scss";
import { Input, Badge } from "antd";
import ProfileMenu from "../../../auth/ProfileMenu/ProfileMenu";
import { StarFilled } from "@ant-design/icons";
import { NavLink, useNavigate } from "react-router-dom";
import { useMovieStore } from "../../../store/useMovieStore";
import { useAuth } from "../../../store/useAuthentication";

const Header = () => {
  const [value, setValue] = useState("");
  const { getBySearch } = useMovieStore();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleSearch = () => {
    getBySearch(value);
    navigate(`/search/${value}`);
  };

  return (
    <div className={scss.header}>
      <div className="container">
        <div className={scss.headerMain}>
          <div className={scss.logo}>
            <NavLink to="/">
              <h2>CineWave</h2>
            </NavLink>
          </div>
          <nav>
            <NavLink
              className={({ isActive }) =>
                isActive ? scss.activeDiv : scss.div
              }
              to="/"
            >
              Home
            </NavLink>
            <NavLink
              className={({ isActive }) =>
                isActive ? scss.activeDiv : scss.div
              }
              to="/movie"
            >
              Movie
            </NavLink>
            <NavLink
              className={({ isActive }) =>
                isActive ? scss.activeDiv : scss.div
              }
              to="/tvshow"
            >
              TV Show
            </NavLink>
            <NavLink
              className={({ isActive }) =>
                isActive ? scss.activeDiv : scss.div
              }
              to="/series"
            >
              Series
            </NavLink>
            <span className={scss.underline} />
          </nav>
          <div className={scss.profileSearch}>
            <Input.Search
              placeholder="Search..."
              variant="filled"
              className={scss.headerInput}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={({ key }) => (key === "Enter" ? handleSearch() : "")}
            />
            <div className={scss.badges}>
              <Badge count={5}>
                <StarFilled className={scss.star} />
              </Badge>
              {user ? (
                <ProfileMenu />
              ) : (
                <button
                  className={scss.btnSignIn}
                  onClick={() => navigate("/login")}
                >
                  Sign In
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
