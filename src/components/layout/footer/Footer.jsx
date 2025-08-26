import React from "react";
import scss from "./Footer.module.scss";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import GitHubIcon from "@mui/icons-material/GitHub";
import { DiscordOutlined } from "@ant-design/icons";
import Select from "../../../ui/select/Select";

const Footer = () => {
  return (
    <div className={scss.footer}>
      <div className="container">
        <div className={scss.allFooter}>
          <div className={scss.footerTop}>
            <h2>Terms Of Use</h2>
            <h2>Privacy-Policy</h2>
            <h2>About</h2>
            <h2>Blog</h2>
            <h2>FAQ</h2>
          </div>
          <div className={scss.footerMain}>
            <p>
              EcoMovie - a unique website providing fascinating information
              about movies and TV shows. Here you can discover all the necessary
              details about your favorite films, actors, directors, ratings, and
              much more. EcoMovie boasts a stylish and intuitive interface that
              makes your search for cinematic masterpieces as convenient and
              enjoyable as possible.
            </p>
          </div>
          <div className={scss.footerIcons}>
            <span>
              <DiscordOutlined className={scss.icon} id={scss.icon} />
            </span>
            <span>
              <InstagramIcon className={scss.icon} />
            </span>
            <span>
              <LinkedInIcon className={scss.icon} />
            </span>
            <span>
              <GitHubIcon className={scss.icon} />
            </span>
            <span>
              <InstagramIcon className={scss.icon} />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
