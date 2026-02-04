import React, { useRef, useState, useEffect } from "react";
import { gsap } from "gsap";
import hospital from '../assets/hospital.png'
import messstudents from '../assets/messstudents.png'
import playground from '../assets/playground.png'
import laboratories from '../assets/laboratories.png'
import craft from '../assets/craft.png'




const images = [
  { title: "Hospital", src: hospital },
  { 
    title: "Mess for Students", 
    src: messstudents, 
    description: "The menu is planned with care to ensure that the food is nutritious and balanced." 
  },
  { title: "Sports Facilities", src: playground },
  { title: "Laboratories", src: laboratories },
  { title: "Craft Technology Design Center", src: craft },
];


export default function Pricing() {
  const [current, setCurrent] = useState(0);
  const containerRef = useRef(null);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + images.length) % images.length);
  };

  useEffect(() => {
    const cards = containerRef.current.children;
    gsap.to(cards, {
      x: (i) => (i - current) * 220, // 220 = card width + margin
      duration: 0.5,
      ease: "power3.out",
    });
  }, [current]);

  return (
    <div className="w-full flex flex-col items-center">
      <h2 className="text-2xl font-bold mb-2">Our Campus & Infrastructure</h2>
      <p className="mb-4 text-gray-600">Explore our state-of-the-art academic, residential, and sports facilities.</p>

      <div className="relative w-full flex items-center">
        <button
          className="absolute left-0 z-10 p-2 bg-white rounded-full shadow"
          onClick={prevSlide}
        >
          ←
        </button>

        <div className="flex overflow-hidden w-[800px] h-[300px] relative">
          <div
            className="flex gap-4 absolute left-0 top-0"
            ref={containerRef}
          >
            {images.map((img, i) => (
              <div
                key={i}
                className={`w-52 h-full rounded-md overflow-hidden relative cursor-pointer ${
                  i === current ? "scale-105 shadow-2xl" : "opacity-50"
                } transition-all duration-300`}
              >
                <img
                  src={img.src}
                  alt={img.title}
                  className="w-full h-full object-cover"
                />
                {i === current && img.description && (
                  <div className="absolute bottom-0 left-0 right-0 p-3 bg-black bg-opacity-50 text-white text-sm">
                    <h3 className="font-semibold">{img.title}</h3>
                    <p>{img.description}</p>
                  </div>
                )}
                {i !== current && (
                  <div className="absolute bottom-2 left-2 text-white text-sm rotate-[-90deg] opacity-70">
                    {img.title}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <button
          className="absolute right-0 z-10 p-2 bg-white rounded-full shadow"
          onClick={nextSlide}
        >
          →
        </button>
      </div>
    </div>
  );
}
