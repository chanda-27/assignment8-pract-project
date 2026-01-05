import React from "react";
import { Link } from "react-router";

const AppCard = ({ data }) => {
  //   console.log(data);
  const { title, image, downloads, ratingAvg } = data;
  return (
    <div className="card bg-base-100  shadow-sm border p-5">
      <figure>
        <img src={image} alt={title} className="w-20 h-20 object-cover" />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{title}</h2>
        <div>
          <p>Downloads:{downloads}</p>
          <p>Ratings:{ratingAvg}</p>
        </div>
        <div className="card-actions justify-end">
          <Link className="btn btn-primary" to={`/app-details/${data.id}`}>
            See Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AppCard;
