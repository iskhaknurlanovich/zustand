import React from "react";
import { Typewriter } from "react-simple-typewriter";
import scss from "./TextWriterWelcome.module.scss";

const TextWriterWelcome = () => {
  const welcome = [
    "Welcome to TmdbMovie - Enjoy the Show!",
    "Discover Movie Magic at TmdbMovie",
    "Get Ready for Cinematic Bliss",
  ];

  return (
    <div>
      <Typewriter
        words={welcome}
        loop={true}
        cursor={true}
        cursorStyle="|"
        typeSpeed={80}
        deleteSpeed={10}
        delaySpeed={2700}
      />
    </div>
  );
};

export default TextWriterWelcome;
