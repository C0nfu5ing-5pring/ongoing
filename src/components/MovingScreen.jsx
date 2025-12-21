import { useEffect, useRef, useState } from "react";

const StarBirth = () => {
  const containerRef = useRef(null);
  const worldRef = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      if (!worldRef.current) return;

      const star = document.createElement("div");

      star.style.position = "absolute";
      star.style.backgroundColor = "white";

      const size = 2 + Math.random() * 3;
      star.style.width = `${size}px`;
      star.style.height = `${size}px`;
      star.style.borderRadius = "50%";

      const x = Math.random() * window.innerWidth;
      const y = Math.random() * window.innerHeight;

      star.style.left = `${x}px`;
      star.style.top = `${y}px`;

      worldRef.current.appendChild(star);

      setTimeout(() => star.remove(), 5000);
    }, 50);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (window.matchMedia("(pointer: coarse)").matches) return;

      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;

      const maxMove = Math.min(20, window.innerWidth * 0.04);

      const x = ((e.clientX - centerX) / centerX) * maxMove;
      const y = ((e.clientY - centerY) / centerY) * maxMove;

      setOffset({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div
      ref={containerRef}
      className="h-screen w-full bg-gray-950 overflow-hidden flex items-center justify-center relative"
    >
      <div
        ref={worldRef}
        className="absolute inset-0"
        style={{
          transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
          transition: "transform 0.12s ease-out",
          willChange: "transform",
        }}
      />
    </div>
  );
};

export default StarBirth;
