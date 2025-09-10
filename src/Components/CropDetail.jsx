import React from 'react';
import { useParams } from 'react-router-dom';

const cropData = {
  tomatoes: {
    name: 'Tomatoes',
    description: 'Rich in vitamins. Grows in warm climates.',
  },
  maize: {
    name: 'Maize',
    description: 'Popular staple crop across Africa.',
  },
  cassava: {
    name: 'Cassava',
    description: 'Drought-resistant root crop.',
  },
};

const CropDetail = () => {
  const { cropId } = useParams();
  const crop = cropData[cropId];

  if (!crop) return <p className="p-4">Crop not found</p>;

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold text-green-700">{crop.name}</h2>
      <p className="mt-4 text-gray-700">{crop.description}</p>
    </div>
  );
};

export default CropDetail;
