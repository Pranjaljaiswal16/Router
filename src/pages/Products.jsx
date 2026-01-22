import React from "react";
import { useNavigate } from "react-router-dom";

const Products = () => {
  const navigate = useNavigate();

  const naviGateHandler = (name) => {
    navigate(`/products/detail/${name}`);
  };
  return (
    <div>
      <h1 className="text-5xl font-thin mb-5">Products</h1>

      <div className="mb-5">
        <h1 className="text-3xl font-thin mb-4">Products 1</h1>
        <button
          className="px-5 py-3 font-thin rounded bg-gray-700 mb-4 cursor-pointer"
          onClick={() => naviGateHandler("Products 1")}
        >
          See Detail
        </button>
      </div>

      <div className="mb-5">
        <h1 className="text-3xl font-thin mb-4">Products 2</h1>
        <button
          className="px-5 py-3 font-thin rounded bg-gray-700 mb-4 cursor-pointer"
          onClick={() => naviGateHandler("Products 2")}
        >
          See Detail
        </button>
      </div>

      <div className="mb-5">
        <h1 className="text-3xl font-thin mb-4">Products 3</h1>
        <button
          className="px-5 py-3 font-thin rounded bg-gray-700 mb-4 cursor-pointer"
          onClick={() => naviGateHandler("Products 3")}
        >
          See Detail
        </button>
      </div>
    </div>
  );
};

export default Products;
