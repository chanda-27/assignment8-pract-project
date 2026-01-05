import React from "react";
import { Link } from "react-router";
import Stat from "../Stat/Stat";

const Banner = () => {
  return (
    <div className="h-[350px] bg-amber-300 flex flex-col items-center justify-center gap-5">
      <h2 className="text-center font-bold pt-5">
        This is just a demo banner to test the functionality
      </h2>
      <div className="flex gap-5">
        <Link className="btn">App Store 🍎</Link>
        <Link className="btn">Play Store 🍎</Link>
      </div>
      <Stat></Stat>
    </div>
  );
};

export default Banner;
