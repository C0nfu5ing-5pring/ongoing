import ExperimentCard from "../components/ExperimentCard";
import gsap from "gsap";
import { useEffect, useRef } from "react";

const Home = () => {
  const containerRef = useRef(null);
  const date = new Date();
  const year = date.getFullYear();

  useEffect(() => {
    gsap.from(containerRef.current.children, {
      opacity: 0,
      y: 20,
      stagger: 0.12,
      duration: 0.7,
      ease: "power2.out",
    });
  }, []);

  return (
    <div className="min-h-screen bg-white text-black flex justify-center scribeedoo">
      <div
        ref={containerRef}
        className="w-full max-w-3xl px-6 py-24 space-y-12"
      >
        <div className="space-y-4">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
            ongoing
          </h1>

          <p className="text-xl md:text-2xl lg:text-3xl text-black/70 max-w-xl vanilla font-bold">
            A collection of small experiments that visualize processes which
            never stop, even when you do.
          </p>
        </div>
        <div className="space-y-2">
          <ExperimentCard title="Hold to Live" path="/hold-to-live" />
          <ExperimentCard title="Star Birth" path="/star-birth" />
          <ExperimentCard
            title="Chemical Equilibrium"
            path="/chemical-equilibrium"
          />
          <ExperimentCard title="Deep Time" path="/deep-time" />
        </div>
        <footer className="py-6 text-center text-lg md:text-xl text-black">
          All rights reserved · Shish Frutwala @{year}
        </footer>
      </div>
    </div>
  );
};

export default Home;
