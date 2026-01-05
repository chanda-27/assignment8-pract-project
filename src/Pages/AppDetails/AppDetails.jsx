import React from "react";
import { useLoaderData, useParams } from "react-router";

const AppDetails = () => {
  const data = useLoaderData();
  //   console.log(data);

  const cardId = useParams();
  //   console.log(cardId.id, data);

  const foundData = data.find((item) => item.id === +cardId.id);
  console.log(foundData);

  return (
    <div>
      <h2>Details</h2>
    </div>
  );
};

export default AppDetails;
