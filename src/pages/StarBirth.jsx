import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import MovingScreen from "../components/MovingScreen";
import gsap from "gsap";
import space from "../audio/space.mp3";

const StarBirth = () => {
  const containerRef = useRef(null);
  const audioRef = useRef(null);
  const uiRef = useRef(null);
  const overlayRef = useRef(null);

  const [spawnInterval, setSpawnInterval] = useState(50);
  const [started, setStarted] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    if (!containerRef.current) return;

    const createStar = () => {
      const star = document.createElement("div");

      const depth = Math.random();
      let size, opacity, bgColor;

      if (depth < 0.3) {
        bgColor = "#DCE9FF";
        size = 4 + Math.random() * 3;
        opacity = 1;
      } else if (depth < 0.6) {
        bgColor = "#F9FAF7";
        size = 3 + Math.random() * 2;
        opacity = 0.9;
      } else if (depth < 0.85) {
        bgColor = "#FFB07C";
        size = 2 + Math.random() * 1.5;
        opacity = 0.7;
      } else {
        bgColor = "#FF8A80";
        size = 1 + Math.random();
        opacity = 0.9;
      }

      star.style.position = "absolute";
      star.style.backgroundColor = bgColor;
      star.style.opacity = opacity;
      star.style.width = `${size}px`;
      star.style.height = `${size}px`;
      star.style.borderRadius = "50%";
      star.style.boxShadow = "0 0 6px rgba(255,120,120,0.6)";
      star.style.left = `${Math.random() * window.innerWidth}px`;
      star.style.top = `${Math.random() * window.innerHeight}px`;

      containerRef.current.appendChild(star);
      setTimeout(() => star.remove(), 5000);
    };

    const id = setInterval(createStar, spawnInterval);
    return () => clearInterval(id);
  }, [spawnInterval]);

  useEffect(() => {
    if (!uiRef.current) return;

    gsap.fromTo(
      uiRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1.2, ease: "power2.out" }
    );
  }, []);

  const startExperience = () => {
    if (overlayRef.current) {
      gsap.to(overlayRef.current, {
        opacity: 0,
        scale: 1.05,
        duration: 0.6,
        ease: "power2.out",
        onComplete: () => setStarted(true),
      });
    }

    if (audioRef.current) {
      audioRef.current.volume = 0.35;
      audioRef.current.loop = true;
      audioRef.current.play();
    }
  };

  const pressAnim = (e) => {
    gsap.fromTo(
      e.currentTarget,
      { scale: 1 },
      { scale: 0.94, duration: 0.1, yoyo: true, repeat: 1 }
    );
  };

  const increaseSpeed = (e) => {
    pressAnim(e);
    setSpawnInterval((prev) => Math.max(10, prev - 10));
  };

  const decreaseSpeed = (e) => {
    pressAnim(e);
    setSpawnInterval((prev) => Math.min(500, prev + 10));
  };

  return (
    <div
      ref={containerRef}
      className="h-screen bg-gray-950 relative overflow-hidden"
    >
      <MovingScreen />

      <audio ref={audioRef} src={space} preload="auto" />

      {!started && (
        <div
          ref={overlayRef}
          onClick={startExperience}
          className="fixed inset-0 z-50 bg-black flex items-center justify-center cursor-pointer"
        >
          <div className="text-white text-center">
            <h1 className="scribeedoo text-4xl md:text-6xl mb-4">
              Click to start
            </h1>
            <p className="vanilla text-lg opacity-70">
              Sound & motion will begin
            </p>
          </div>
        </div>
      )}

      <div
        ref={uiRef}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col gap-6"
      >
        <div className="flex justify-center gap-6">
          <button
            onClick={increaseSpeed}
            className="bg-black scribeedoo text-xl lg:text-4xl text-white hover:bg-green-500 transition px-6 py-3 border-2 rounded-xl"
          >
            Increase
          </button>

          <button
            onClick={decreaseSpeed}
            className="bg-black scribeedoo text-xl lg:text-4xl text-white hover:bg-red-400 transition px-6 py-3 border-2 rounded-xl"
          >
            Decrease
          </button>
        </div>

        <button
          onClick={() => navigate(-1)}
          className="bg-black scribeedoo text-xl lg:text-4xl text-white hover:bg-red-400 transition px-6 py-3 border-2 rounded-xl"
        >
          Back
        </button>
      </div>

      <div className="absolute top-10 left-1/2 -translate-x-1/2 max-w-3xl bg-black/40 text-white rounded-xl text-center vanilla pointer-events-none p-6">
        <h2 className="text-4xl mb-5 scribeedoo">Star Birth</h2>
        <p className="wahroonga text-base md:text-lg lg:text-xl">
          Stars are born constantly across the universe. Stars that appear red
          are usually farther away. This simulation accelerates cosmic time,
          letting you witness an endless process that continues even when we
          aren't watching.
        </p>
        <p className="mt-4 text-xl md:text-2xl lg:text-3xl">
          <strong>Stars per second:</strong> {(1000 / spawnInterval).toFixed(1)}
        </p>
      </div>
    </div>
  );
};

export default StarBirth;
