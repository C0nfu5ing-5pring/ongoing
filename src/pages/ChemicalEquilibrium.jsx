import { useEffect, useState, useRef } from "react";
import Box from "@mui/material/Box";
import RoughButton from "../components/RoughButton";
import RoughSlider from "../components/RoughSlider";
import ChemEquiliBackground from "../components/ChemEquiliBackground";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";

const ChemicalEquilibrium = () => {
  const navigate = useNavigate();

  const containerRef = useRef(null);
  const headerRef = useRef(null);
  const controlsRef = useRef(null);
  const directionRef = useRef(null);

  const [reactants, setReactants] = useState(50);
  const [products, setProducts] = useState(50);
  const [temperature, setTemperature] = useState(20);
  const [direction, setDirection] = useState("Right");
  const [reactionType, setReactionType] = useState("exothermic");

  const tempMarks = [
    { value: 0, label: "0°C" },
    { value: 20, label: "20°C" },
    { value: 37, label: "37°C" },
    { value: 100, label: "100°C" },
  ];

  const calculateShift = (reactants, products, temperature, reactionType) => {
    if (reactants > products) {
      if (reactionType === "exothermic") {
        return temperature > 50 ? "Left" : "Right";
      } else {
        return temperature > 50 ? "Right" : "Left";
      }
    } else if (reactants < products) {
      if (reactionType === "exothermic") {
        return "Left";
      } else {
        return "Right";
      }
    } else {
      return "No Shift";
    }
  };

  useEffect(() => {
    const direct = calculateShift(
      reactants,
      products,
      temperature,
      reactionType
    );
    setDirection(direct);
  }, [reactants, products, temperature, reactionType]);

  const equilibriumConstant = products ** 2 / reactants ** 4;

  useEffect(() => {
    gsap.from(containerRef.current.children, {
      opacity: 0,
      y: 30,
      stagger: 0.15,
      duration: 0.8,
      ease: "power2.out",
    });

    gsap.from(headerRef.current, {
      scale: 0.95,
      opacity: 0,
      duration: 0.6,
      ease: "power2.out",
    });

    gsap.from(controlsRef.current.children, {
      opacity: 0,
      y: 20,
      stagger: 0.2,
      duration: 0.6,
      delay: 0.3,
      ease: "power2.out",
    });
  }, []);

  useEffect(() => {
    if (!directionRef.current) return;

    gsap.fromTo(
      directionRef.current,
      { scale: 1 },
      {
        scale: 1.08,
        duration: 0.2,
        yoyo: true,
        repeat: 1,
        ease: "power1.out",
      }
    );
  }, [direction]);

  const handleOnClick = () => {
    navigate(-1);
  };

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-[#F2F0EF] flex justify-center flex-col px-10 sm:px-10 md:px-20 py-6"
    >
      <ChemEquiliBackground />

      <div ref={headerRef} className="w-full text-center text-black mb-8">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold inlines mb-4">
          Chemical Equilibrium
        </h1>

        <div className="text-3xl md:text-4xl lg:text-5xl font-bold scribeedoo mb-3">
          N₂ + 3H₂ <span className="mx-2">⇌</span> 2NH₃
        </div>

        <div
          ref={directionRef}
          className="text-2xl md:text-3xl mt-10 scribeedoo"
        >
          Equilibrium shifts towards:
          <span
            className={`ml-2 font-bold ${
              direction === "Right"
                ? "text-green-600"
                : direction === "Left"
                ? "text-red-600"
                : "text-gray-600"
            }`}
          >
            {direction === "Right"
              ? "→ Products"
              : direction === "Left"
              ? "← Reactants"
              : "↔ No Shift"}
          </span>
          <p>
            Value of Equilibrium Constant is:{" "}
            <span className="text-blue-600 font-bolds">
              {equilibriumConstant.toExponential(2)}
            </span>
          </p>
        </div>

        <p className="text-base md:text-lg lg:text-xl text-black/90 max-w-2xl mx-auto wahroonga mt-5">
          According to Le Chatelier's Principle, the system shifts to oppose the
          applied change and re-establish equilibrium.
        </p>
      </div>

      <div ref={controlsRef} className="mx-auto flex gap-8">
        <RoughButton
          onClick={() => setReactionType("exothermic")}
          strokeColor={reactionType === "exothermic" ? "#16A34A" : "#000"}
          className="text-black text-lg md:text-xl"
        >
          Exothermic
        </RoughButton>

        <RoughButton
          onClick={() => setReactionType("endothermic")}
          strokeColor={reactionType === "endothermic" ? "#16A34A" : "#000"}
          className="text-black text-lg md:text-xl"
        >
          Endothermic
        </RoughButton>
      </div>

      <div className="flex flex-wrap justify-center mx-auto items-center py-10 gap-4">
        <Box sx={{ width: "100%", maxWidth: 300 }}>
          <div className="font-semibold text-lg md:text-xl lg:text-2xl text-center text-black scribeedoo">
            Reactants Concentration
          </div>
          <RoughSlider
            value={reactants}
            onChange={(e, val) => setReactants(val)}
            valueLabelDisplay="auto"
            min={0}
            max={100}
          />
        </Box>

        <Box sx={{ width: "100%", maxWidth: 300 }}>
          <div className="font-semibold text-lg md:text-xl lg:text-2xl text-center text-black scribeedoo">
            Products Concentration
          </div>
          <RoughSlider
            value={products}
            onChange={(e, val) => setProducts(val)}
            valueLabelDisplay="auto"
            min={0}
            max={100}
          />
        </Box>

        <Box sx={{ width: "100%", maxWidth: 300 }}>
          <div className="font-semibold text-lg md:text-xl lg:text-2xl text-center text-black scribeedoo">
            Temperature
          </div>
          <RoughSlider
            value={temperature}
            onChange={(e, val) => setTemperature(val)}
            valueLabelDisplay="auto"
            step={null}
            marks={tempMarks}
            min={0}
            max={100}
          />
        </Box>
      </div>

      <div className="mx-40 flex justify-center">
        <RoughButton onClick={handleOnClick} className="text-lg md:text-xl">
          Back
        </RoughButton>
      </div>
    </div>
  );
};

export default ChemicalEquilibrium;
