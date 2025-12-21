import { useEffect, useRef } from "react";
import rough from "roughjs/bundled/rough.esm.js";
import { useNavigate } from "react-router-dom";

const RoughBox = ({
  children,
  stroke = "black",
  fill = "black",
  textColor = "black",
}) => {
  const textRef = useRef(null);
  const svgRef = useRef(null);
  const navigate = useNavigate();

  const handleOnClick = () => {
    navigate(-1);
  };

  useEffect(() => {
    if (!textRef.current || !svgRef.current) return;

    const svg = svgRef.current;
    const rc = rough.svg(svg);
    const rect = textRef.current.getBoundingClientRect();

    while (svg.firstChild) svg.removeChild(svg.firstChild);

    const width = rect.width;
    const height = rect.height;

    svg.setAttribute("width", width);
    svg.setAttribute("height", height);

    const box = rc.rectangle(0, 0, width, height, {
      stroke,
      strokeWidth: 2,
      roughness: 3,
      fill,
      fillStyle: "hachure",
      fillWeight: 0.4,
    });

    svg.appendChild(box);
  }, [children, stroke, fill]);

  return (
    <div
      onClick={handleOnClick}
      className="relative inline-block cursor-pointer select-none justify-center"
    >
      <svg
        ref={svgRef}
        className="absolute inset-0 -z-10"
        style={{ pointerEvents: "none" }}
      />
      <h2
        ref={textRef}
        className={`relative z-10 scribeedoo px-3 py-2 md:px-5 md:py-3 text-xl sm:text-3xl font-semibold wrap-break-words`}
        style={{ color: textColor }}
      >
        {children}
      </h2>
    </div>
  );
};

export default RoughBox;
