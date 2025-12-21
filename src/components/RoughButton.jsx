import React, { useRef, useEffect } from "react";
import rough from "roughjs/bundled/rough.esm.js";

const RoughButton = ({
  children,
  onClick,
  className = "",
  strokeColor = "#000",
}) => {
  const svgRef = useRef(null);
  const buttonRef = useRef(null);

  const draw = () => {
    if (!svgRef.current || !buttonRef.current) return;

    const svg = svgRef.current;
    const button = buttonRef.current;
    const rc = rough.svg(svg);

    while (svg.firstChild) {
      svg.removeChild(svg.firstChild);
    }

    const rect = button.getBoundingClientRect();
    const padding = 6;

    svg.setAttribute("width", rect.width + padding * 2);
    svg.setAttribute("height", rect.height + padding * 2);

    svg.style.position = "absolute";
    svg.style.top = `-${padding}px`;
    svg.style.left = `-${padding}px`;
    svg.style.pointerEvents = "none";

    const node = rc.rectangle(
      padding / 2,
      padding / 2,
      rect.width + padding,
      rect.height + padding,
      {
        stroke: strokeColor,
        strokeWidth: 2,
        roughness: 3,
        fill: "#000",
        fillStyle: "hachure",
        fillWeight: 0.5,
      }
    );

    svg.appendChild(node);
  };

  useEffect(() => {
    draw();

    window.addEventListener("resize", draw);
    return () => window.removeEventListener("resize", draw);
  }, [children, strokeColor]);

  return (
    <button
      onClick={onClick}
      ref={buttonRef}
      className={`relative inline-block cursor-pointer select-none ${className}`}
      style={{
        padding: "10px 20px",
        background: "transparent",
        border: "none",
        position: "relative",
      }}
    >
      <svg
        ref={svgRef}
        className="absolute top-0 left-0"
        style={{ pointerEvents: "none", zIndex: 2 }}
      />
      <span
        className="relative wahroonga font-bold text-black"
        style={{
          textShadow: "0 0 5px white",
          userSelect: "none",
        }}
      >
        {children}
      </span>
    </button>
  );
};

export default RoughButton;
