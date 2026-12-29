import React from "react";
import { useCatalog } from "../context/catalogContext";
import Carousel from "../components/Carousel";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useNavigate } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);

export const Home = () => {
  const navigate = useNavigate();
  const { products } = useCatalog();
  const newArrival = products.find((product) => product.new_arrival);
  const bestSeller = products.find((product) => product.bestseller);

  useGSAP(() => {
  gsap.from(".title", {
    y: 200,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".title",
      start: "top 80%",
      toggleActions: "play reverse play reverse",
    },
  });

});

  return (
    <div className="relative min-h-svh w-full overflow-hidden bg-cover bg-center pt-[84px] pb-6 sm:pb-10" style={{ backgroundImage: "url('/home_bg.png')" }}>
      <div className="absolute inset-0 bg-gray-900/65 backdrop-blur-xs z-0" />

      <div className="relative z-10 mx-auto grid min-h-[calc(100svh-120px)] max-w-[1600px] grid-cols-1 items-center gap-3 px-3 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.3fr)_minmax(0,0.82fr)] lg:gap-4 lg:px-8">
        {/* Desktop message */}
        <div className="z-20 hidden min-w-0 flex-col items-start gap-4 lg:flex">
          <p className="text-[clamp(2rem,3.6vw,3.75rem)] font-black leading-[1.08] text-gray-300 capitalize">
            Style that feels like you. Elevated. effortless.
          </p>
          <button type="button" onClick={() => navigate("/collections")} className="min-h-12 w-full rounded-full border-2 border-gray-600 bg-gray-700 px-5 py-2.5 text-xl text-gray-200 transition hover:bg-gray-600">
            Shop Now
          </button>
        </div>

        {/* Keep the original GSAP title and rotating carousel. Only the surrounding layout adapts. */}
        <div className="relative flex min-w-0 flex-col items-center justify-center text-center">
          {/* One shared stage: the rotating shirts sit in front of the wordmark. */}
          <div className="relative isolate flex h-[220px] w-full min-w-0 items-center justify-center sm:h-[270px] md:h-[320px] lg:h-[390px] xl:h-[460px]">
            <div className="title relative z-0 flex w-full min-w-0 items-center justify-center">
              <h1 className="select-none bg-clip-text text-[clamp(5.25rem,24vw,12rem)] leading-none text-transparent drop-shadow-2xl lg:text-[clamp(7rem,14vw,15rem)]"
                style={{
                  fontFamily: "Abril Fatface",
                  backgroundImage: "url('/skin.jpeg')",
                  backgroundSize: "cover",
                  backgroundPosition: "left",
                }}>VYRA</h1>
            </div>

            <div className="pointer-events-none absolute z-10 left-1/2 top-1/2 mt-5 -translate-x-1/2 -translate-y-1/2 scale-[0.70] min-[400px]:scale-[0.78] sm:mt-7 sm:scale-[0.9] md:mt-20 lg:mt-[115px] lg:scale-[0.65] xl:mt-[175px] xl:scale-[0.85] 2xl:mt-[210px] 2xl:scale-95">
              <Carousel />
            </div>
          </div>

          <p className="relative z-20 max-w-lg text-center text-base text-gray-300 sm:text-xl lg:text-2xl">Wear what speaks louder than words.</p>

          <div className="relative z-20 mt-4 flex w-full max-w-sm flex-col items-center gap-5 lg:hidden">
            <p className="text-center text-sm leading-relaxed text-gray-300 sm:text-base">
              VYRA is not just a name stitched onto fabric, it is an attitude shaped by movement, ambition, and quiet confidence. Every piece is designed for people who live between moments, who understand that style is not about being loud but about being unmistakable.
            </p>
            <button type="button" onClick={() => navigate("/collections")} className="min-h-12 rounded-full border-2 border-gray-600 bg-gray-700 px-7 py-2.5 text-lg text-gray-200 transition hover:bg-gray-600">Shop Now</button>
          </div>
        </div>

        <div className="relative z-20 hidden min-w-0 flex-col items-center gap-5 lg:flex">
          {[["New Arrivals", newArrival], ["Best Sellers", bestSeller]].map(([label, product]) => (
            <button type="button" key={label} onClick={() => navigate(product ? `/product/${product.id}` : "/collections")} className="relative aspect-square w-full max-w-[200px] rounded-xl border-2 border-gray-300/80 bg-gray-800 p-2 pt-5 transition hover:border-white">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gray-900 px-2 text-xs text-white sm:text-sm">{label}</span>
              {product && <img src={product.image_url} className="h-full w-full rounded-lg object-contain" alt={product.name} />}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
