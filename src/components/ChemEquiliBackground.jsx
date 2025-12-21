import { useEffect, useRef } from "react";
import benzene from "../images/benzene.png";
import copper from "../images/copper.png";
import cyclic from "../images/cyclic.png";
import atom from "../images/atom.png";
import triangle from "../images/triangle.png";
import water from "../images/water.png";

const images = [benzene, copper, cyclic, atom, triangle, water];

const virtual_width = 2000;
const virtual_height = 1200;

const ChemEquiliBackground = ({ count = 22 }) => {
  const itemsRef = useRef([]);

  useEffect(() => {
    itemsRef.current = Array.from({ length: count }).map(() => {
      const img = images[Math.floor(Math.random() * images.length)];

      return {
        src: img,
        x: Math.random() * virtual_width,
        y: Math.random() * virtual_height,
        rotate: Math.random() * 360,
        size: 140 + Math.random() * 50,
        opacity: 0.08 + Math.random() * 0.07,
      };
    });
  }, [count]);

  return (
    <div className="pointer-events-none fixed inset-0 z-1 overflow-hidden">
      {itemsRef.current.map((item, index) => (
        <img
          key={index}
          src={item.src}
          alt=""
          draggable={false}
          style={{
            position: "absolute",
            left: item.x,
            top: item.y,
            width: item.size,
            opacity: item.opacity,
            transform: `rotate(${item.rotate}deg)`,
            filter: "grayscale(100%)",
          }}
        />
      ))}
    </div>
  );
};

export default ChemEquiliBackground;
