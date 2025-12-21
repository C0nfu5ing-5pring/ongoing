import { useEffect, useState, useRef } from "react";
import gsap from "gsap";
import RoughBox from "../components/RoughBox";

const seconds_in_minute = 60;
const seconds_in_hour = 60 * 60;
const seconds_in_day = 24 * seconds_in_hour;
const seconds_in_month = 30.44 * seconds_in_day;

const DeepTime = () => {
  const [now, setNow] = useState(Date.now());
  const containerRef = useRef(null);
  const timeRef = useRef(null);

  useEffect(() => {
    let start = localStorage.getItem("deepTimeStart");

    if (!start) {
      start = Date.now();
      localStorage.setItem("deepTimeStart", start);
    }

    const id = setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!containerRef.current || !timeRef.current) return;

    gsap.fromTo(
      containerRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1.5, ease: "power2.out" }
    );

    gsap.to(timeRef.current, {
      scale: 1.01,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }, []);

  const startTime = Number(localStorage.getItem("deepTimeStart"));
  let elapsedSeconds = Math.floor((now - startTime) / 1000);

  const months = Math.floor(elapsedSeconds / seconds_in_month);
  elapsedSeconds %= seconds_in_month;

  const days = Math.floor(elapsedSeconds / seconds_in_day);
  elapsedSeconds %= seconds_in_day;

  const hours = Math.floor(elapsedSeconds / seconds_in_hour);
  elapsedSeconds %= seconds_in_hour;

  const minutes = Math.floor(elapsedSeconds / seconds_in_minute);
  const seconds = elapsedSeconds % seconds_in_minute;

  return (
    <div
      ref={containerRef}
      className="h-screen flex flex-col items-center justify-center bg-black text-white"
    >
      <div ref={timeRef} className="text-center font-mono space-y-6 scribeedoo">
        <div className="text-5xl md:text-7xl tracking-wide">
          14,000,000,000 years
        </div>

        <div className="text-3xl md:text-4xl">
          {months} months · {days} days
        </div>

        <div className="text-xl md:text-2xl tracking-widest">
          {String(hours).padStart(2, "0")}:{String(minutes).padStart(2, "0")}:
          {String(seconds).padStart(2, "0")}
        </div>
      </div>

      <div className="mt-10">
        <RoughBox
          children="Back"
          fill="white"
          stroke="white"
          textColor="white"
        />
      </div>
    </div>
  );
};

export default DeepTime;
