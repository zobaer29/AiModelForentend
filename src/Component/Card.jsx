import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Card = () => {
  const [models, setModels] = useState([]);

  useEffect(() => {
    fetch("https://backend-sigma-lac-4ewhy61yle.vercel.app/model")
      .then((res) => res.json())
      .then((data) => {
        const sortedModels = data
          .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
          .slice(0, 6);
        setModels(sortedModels);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="p-8 min-h-screen">
      <h1 className="text-4xl font-bold mb-8 text-center">
        Featured AI Models
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {models.map((model) => (
          <div
            key={model._id}
            className="rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-105 overflow-hidden border"
          >
            <img
              src={model.image}
              alt={model.name}
              className="w-full h-48 object-cover hover:brightness-110 transition-all"
            />
            <div className="p-5">
              <h2 className="text-lg font-bold truncate">{model.name}</h2>
              <p className="mt-2 text-sm">
                <span className="font-semibold">Framework:</span>{" "}
                {model.framework}
              </p>
              <p className="mt-2 text-xs">
                <span className="font-semibold">Created At:</span>{" "}
                {new Date(model.createdAt).toLocaleString()}
              </p>
              <div className="mt-4 flex justify-end">
                <Link
                  to={`/viewmore/${model._id}`}
                  className="px-4 py-2 font-semibold rounded-lg transition-all shadow-md hover:shadow-lg"
                >
                  View More
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 text-center">
        <Link
          to="/allmodel"
          className="px-6 py-3 font-bold rounded-lg transition-all shadow-lg hover:shadow-xl"
        >
          Show All Models
        </Link>
      </div>
    </div>
  );
};

export default Card;
