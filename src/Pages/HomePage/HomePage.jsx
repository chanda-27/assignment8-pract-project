import React from "react";
import { Link, useLoaderData } from "react-router";
import Banner from "../../Components/Banner/Banner";
import AppCard from "../../Components/AppCard/AppCard";

const HomePage = () => {
  const loadData = useLoaderData();
  const data8 = loadData.slice(0, 8);
  console.log(data8);

  return (
    <div>
      <Banner></Banner>
      <div className="grid lg:grid-cols-4 sm:grid-cols-3 gap-1">
        {data8.map((data) => (
          <AppCard key={data.id} data={data}></AppCard>
        ))}
      </div>
      <div className="my-5 flex justify-center">
        <Link className="btn" to={"/apps"}>
          See All
        </Link>
      </div>
    </div>
  );
};

export default HomePage;
