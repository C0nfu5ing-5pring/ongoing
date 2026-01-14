import { Analytics } from "@vercel/analytics/react";
import Directions from "./Directions";

const App = () => {
  return (
    <>
      <Directions />
      <Analytics />
    </>
  );
};

export default App;
