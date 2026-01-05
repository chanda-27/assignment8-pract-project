import React from "react";
import { useLoaderData } from "react-router";
import Banner from "../../Components/Banner/Banner";

const HomePage = () => {
  const loadData = useLoaderData();

  return (
    <div>
      <Banner></Banner>
    </div>
  );
};

export default HomePage;
