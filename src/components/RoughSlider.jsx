import { styled } from "@mui/material/styles";
import Slider from "@mui/material/Slider";

const MinimalRoughSlider = styled(Slider)(() => ({
  color: "#000",
  height: 2,

  "& .MuiSlider-rail": {
    opacity: 0.5,
    backgroundColor: "#000",
    height: 2,
  },

  "& .MuiSlider-track": {
    height: 5,
    border: "none",
  },

  "& .MuiSlider-thumb": {
    height: 16,
    width: 2,
    backgroundColor: "#000",
    borderRadius: 0,
    marginTop: -7,
    boxShadow: "none",
    "&:hover, &.Mui-focusVisible, &.Mui-active": {
      boxShadow: "none",
      transform: "scale(1.2)",
    },
  },

  "& .MuiSlider-valueLabel": {
    fontFamily: "'scribeedoo', sans-serif",
    color: "#000",
    fontWeight: "bold",
    fontSize: "1rem",
  },

  "& .MuiSlider-markLabel": {
    fontFamily: "'scribeedoo', sans-serif",
    fontWeight: "bold",
    fontSize: "1rem",
  },
}));

export default MinimalRoughSlider;
