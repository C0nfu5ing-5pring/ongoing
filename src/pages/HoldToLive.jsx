import { useEffect, useState, useRef } from "react";
import gsap from "gsap";
import heartImage from "../images/heart.png";
import RoughProgressBar from "../components/RoughProgressBar";
import RoughBox from "../components/RoughBox";
import heartbeat from "../audio/heartbeat.mp3";

const HoldToLive = () => {
  const [isHolding, setIsHolding] = useState(false);
  const [oxygenLevel, setOxygenLevel] = useState(100);
  const heartRef = useRef(null);
  const tl = useRef(null);
  const finalBeatPlayed = useRef(false);
  const audioRef = useRef(null);

  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const uiRef = useRef(null);

  const handleMouseLeave = () => setIsHolding(false);
  const handleMouseDown = () => {
    setIsHolding(true);
    if (audioRef.current && audioRef.current.paused) {
      audioRef.current.play().catch(() => {});
    }
  };
  const handleMouseUp = () => setIsHolding(false);
  const handleTouchStart = () => {
    setIsHolding(true);
    if (audioRef.current && audioRef.current.paused) {
      audioRef.current.play().catch(() => {});
    }
  };
  const handleTouchEnd = () => setIsHolding(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setOxygenLevel((prev) =>
        isHolding ? Math.min(prev + 1, 100) : Math.max(prev - 2, 0)
      );
    }, 200);
    return () => clearInterval(interval);
  }, [isHolding]);

  const systemState =
    oxygenLevel > 60 ? "stable" : oxygenLevel > 30 ? "warning" : "failure";

  useEffect(() => {
    if (!heartRef.current) return;

    tl.current = gsap.timeline({ repeat: -1, yoyo: true, repeatDelay: 0.1 });
    tl.current
      .to(heartRef.current, {
        scale: 1.1,
        rotation: 2,
        duration: 0.1,
        ease: "rough({strength:2, points:20})",
      })
      .to(heartRef.current, {
        scale: 1,
        rotation: -2,
        duration: 0.1,
        ease: "rough({strength:2, points:20})",
      });

    return () => tl.current.kill();
  }, []);

  useEffect(() => {
    if (!tl.current) return;

    if (oxygenLevel === 0 && !finalBeatPlayed.current) {
      finalBeatPlayed.current = true;

      audioRef.current?.pause();
      audioRef.current.currentTime = 0;

      gsap.to(heartRef.current, {
        scale: 1.5,
        rotation: 15,
        duration: 0.3,
        yoyo: true,
        repeat: 1,
        onComplete: () => {
          tl.current.pause();
          gsap.set(heartRef.current, { scale: 1, rotation: 0 });
        },
      });
    } else {
      finalBeatPlayed.current = false;
      const duration = oxygenLevel > 60 ? 0.6 : oxygenLevel > 30 ? 1 : 1.4;
      tl.current.timeScale(0.6 / duration).play();

      if (audioRef.current) {
        audioRef.current.playbackRate = 0.6 / duration;
        audioRef.current.loop = true;
      }
    }
  }, [oxygenLevel]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(titleRef.current, {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });

      gsap.from(subtitleRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        delay: 0.3,
      });

      gsap.from(heartRef.current, {
        scale: 0.8,
        opacity: 0,
        duration: 1,
        delay: 0.6,
        ease: "elastic.out(1, 0.5)",
      });

      gsap.from(uiRef.current, {
        opacity: 0,
        y: 20,
        duration: 0.8,
        delay: 1,
        stagger: 0.15,
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="py-20 px-20 flex flex-col justify-center">
      <h1
        ref={titleRef}
        className="text-5xl md:text-6xl lg:text-8xl scribeedoo text-center"
      >
        Hold To Live
      </h1>

      <h4
        ref={subtitleRef}
        className="text-2xl md:text-3xl lg:text-4xl vanilla font-bold text-center"
      >
        Release, and things begin to fail.
      </h4>

      <div
        ref={uiRef}
        className="flex flex-col justify-center items-center gap-6"
      >
        <div
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseLeave}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="interactive-heart cursor-pointer h-[50vh]"
        >
          <img
            ref={heartRef}
            src={heartImage}
            className="max-w-96 mt-20 mx-auto"
            draggable="false"
            alt="Heart"
          />
        </div>

        <div className="scribeedoo text-2xl md:text-3xl font-black">
          System state:
          <span className="vanilla ml-2">{systemState}</span>
        </div>

        <RoughProgressBar progress={oxygenLevel} />

        <RoughBox
          children="Back"
          fill="black"
          stroke="black"
          textColor="black"
        />
      </div>

      <audio ref={audioRef} src={heartbeat} preload="auto" hidden />
    </div>
  );
};

export default HoldToLive;
