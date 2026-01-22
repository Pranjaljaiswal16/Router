import React from "react";
import { useNavigate, useParams } from "react-router-dom";

const ProductsDetail = () => {
  const navigate = useNavigate();
  const params = useParams();
  return (
    <div>
      <h1 className="text-5xl font-thin mb-5 text-red-600">{params.name}</h1>
      <h2 className="text-4xl font-thin mb-5">ProductsDetail</h2>

      <button
        className="rounded px-5 py-3 bg-gray-700 font-thin mt-6"
        onClick={() => navigate(-1)}
      >
        Go Back
      </button>
    </div>
  );
};

export default ProductsDetail;
