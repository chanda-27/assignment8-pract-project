import React, { useState } from "react";
import { useLoaderData } from "react-router";
import AppCard from "../../Components/AppCard/AppCard";

const Apps = () => {
  const allApps = useLoaderData();

  const [searchApps, setSearchApps] = useState(allApps);
  const handleChange = (e) => {
    const inputText = e.target.value;
    const filtered = searchApps.filter((data) =>
      data.title.toLowerCase().includes(inputText.toLowerCase())
    );
    setSearchApps(filtered);
  };
  return (
    <div>
      <div className="flex justify-between my-5">
        <h2>Total Apps Found {searchApps.length} </h2>
        <input
          type="text"
          placeholder="search your app"
          onChange={handleChange}
          className="input"
        />
      </div>
      <div className="grid lg:grid-cols-4 sm:grid-cols-3 gap-1">
        {searchApps.map((data) => (
          <AppCard key={data.id} data={data}></AppCard>
        ))}
      </div>
    </div>
  );
};

export default Apps;
