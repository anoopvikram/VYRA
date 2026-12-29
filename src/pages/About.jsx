import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export const About = () => {
  

const container = useRef();

useGSAP(() => {

  gsap.from(".vyra-content", {
    x: 100,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".vyra-content",
      start: "top 80%",
      toggleActions: "play reverse play reverse",
    },
  });

  gsap.from(".vyra-mask", {
    x: -100,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".vyra-mask",
      start: "top 80%",
      toggleActions: "play reverse play reverse",
    },
  });

}, { scope: container });




  return (
    <section 
      id="about"
      ref={container}
      className="relative flex min-h-[75svh] w-full items-center justify-center overflow-hidden bg-cover bg-center px-4 py-14 sm:min-h-[calc(100svh-72px)] sm:px-8 sm:py-20"
      style={{ backgroundImage: "url('/home_mask_2.jpeg')" }}
    >
      <div className="absolute inset-0 bg-gray-900/70 backdrop-blur-md"></div>

      <div className="relative z-10 grid w-full max-w-6xl min-w-0 grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-10">

        {/* VYRA masked text */}
        <div className="flex w-full min-w-0 items-center justify-center py-3">
          <h1
            className="vyra-mask select-none bg-clip-text text-[clamp(5.25rem,24vw,10rem)] leading-none text-transparent md:text-[clamp(6rem,13vw,12rem)]"
            style={{
              fontFamily: "Abril Fatface",
              backgroundImage: "url('/skin.jpeg')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            VYRA
          </h1>
        </div>

        {/* Right content */}
        <div className="vyra-content flex min-w-0 flex-col gap-5 text-gray-300 md:max-w-xl">
          <h1 className="hidden text-4xl font-black text-gray-200 md:block">VYRA</h1>

          <p className="text-center text-lg leading-relaxed text-gray-300 sm:text-xl md:text-left">
            VYRA is a modern streetwear brand built for people who don’t fit into boxes.
            We design clothes that feel effortless but speak loud.
          </p>

          <p className="text-center leading-relaxed text-gray-300 md:text-left">
            Every piece is crafted to move with you — from late night drives to early
            morning coffee runs. No trends. No noise. Just clean design, premium fabric,
            and real attitude.
          </p>

          <div className="mt-2 flex flex-wrap justify-center gap-3 md:justify-start">
            <Link to="/collections" className="inline-flex min-h-12 items-center rounded-full border-2 border-gray-600 bg-gray-700 px-6 text-gray-100 transition hover:bg-gray-600">Shop VYRA</Link>
          </div>
        </div>

      </div>
    </section>
  );
};
