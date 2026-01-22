import React from "react";
import Mainroutes from "./Routes/Mainroutes";
import Nav from "./components/Nav";

const App = () => {
  return (
    <div className="w-screen h-screen bg-gray-900 text-white px-[10%]">
      <Nav />
      <Mainroutes />
    </div>
  );
};

export default App;
