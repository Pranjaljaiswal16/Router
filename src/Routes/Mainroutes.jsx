import { Route, Routes } from "react-router-dom";
import Home from "../pages/Home";
import About from "../pages/About";
import Products from "../pages/Products";
import Services from "../pages/Services";
import ProductsDetail from "../pages/ProductsDetail";

const Mainroutes = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/detail/:name" element={<ProductsDetail />} />
        <Route path="/services" element={<Services />} />
      </Routes>
    </div>
  );
};

export default Mainroutes;
