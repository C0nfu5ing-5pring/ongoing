import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import HoldToLive from "./pages/HoldToLive";
import StarBirth from "./pages/StarBirth";
import ChemicalEquilibrium from "./pages/ChemicalEquilibrium";
import DeepTime from "./pages/DeepTime";

const Directions = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/hold-to-live" element={<HoldToLive />} />
        <Route path="/star-birth" element={<StarBirth />} />
        <Route path="/chemical-equilibrium" element={<ChemicalEquilibrium />} />
        <Route path="/deep-time" element={<DeepTime />} />
      </Routes>
    </BrowserRouter>
  );
};

export default Directions;
