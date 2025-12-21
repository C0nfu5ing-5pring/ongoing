import { useNavigate } from "react-router-dom";

const ExperimentCard = ({ title, path, index }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(path)}
      className="group flex items-center justify-between cursor-pointer py-6 border-b border-black/20 hover:border-black transition"
    >
      <span className="text-2xl md:text-3xl font-medium tracking-tight">
        {title}
      </span>

      <span className="text-xl md:text-2xl opacity-0 group-hover:opacity-100 -translate-x-2.5 group-hover:translate-x-0 transition-all duration-300">
        →
      </span>
    </div>
  );
};

export default ExperimentCard;
