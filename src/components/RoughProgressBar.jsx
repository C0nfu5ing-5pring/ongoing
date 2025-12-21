import { useRef, useEffect } from "react";
import rough from "roughjs/bundled/rough.esm";

const RoughProgressBar = ({ progress }) => {
  const svgRef = useRef(null);

  useEffect(() => {
    const svg = svgRef.current;
    svg.innerHTML = "";

    const rc = rough.svg(svg);

    const track = rc.rectangle(0, 0, 300, 20, {
      stroke: "#666",
      strokeWidth: 3,
      roughness: 1.5,
      fill: "#ccc",
      fillStyle: "solid",
    });
    svg.appendChild(track);

    const fillWidth = (progress / 100) * 300;
    if (fillWidth > 0) {
      const fill = rc.rectangle(0, 0, fillWidth, 20, {
        stroke: "#228B22",
        strokeWidth: 3,
        roughness: 1.2,
        fill: "rgba(34, 139, 34, 0.8)",
        fillStyle: "hachure",
      });
      svg.appendChild(fill);
    }
  }, [progress]);

  return <svg ref={svgRef} width={300} height={20}></svg>;
};

export default RoughProgressBar;
