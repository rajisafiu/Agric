
import React from 'react';
import { Link } from 'react-router-dom';

const CropCard = ({ name, image, description }) => {
  return (
    <Link to={`/crops/${name.toLowerCase()}`}>
      <div className="bg-white shadow-md rounded overflow-hidden hover:scale-105 transform transition duration-300">
        <img
          src={image}
          alt={name}
          className="w-full h-100 object-cover"
        />
        <div className="p-4">
          <h3 className="text-xl font-semibold text-green-700">{name}</h3>
          <p className="text-sm text-gray-600 mt-2">{description}</p>
        </div>
      </div>
    </Link>
  );
};

export default CropCard;


