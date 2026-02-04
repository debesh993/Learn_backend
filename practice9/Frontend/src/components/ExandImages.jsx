import React, { useRef } from "react";
import gsap from "gsap";

const ImageAccordion = () => {

  const blocksRef = useRef([]);

  const images = [
    "https://picsum.photos/id/1015/600/800",
    "https://picsum.photos/id/1025/600/800",
    "https://picsum.photos/id/1035/600/800",
    "https://picsum.photos/id/1045/600/800"
  ];

  const handleExpand = (index) => {
    blocksRef.current.forEach((block, i) => {
      if (i === index) {
        gsap.to(block, {
          flex: 4,
          duration: 0.8,
          ease: "power3.out"
        });
        gsap.to(block.querySelector("img"), {
          filter: "blur(0px)",
          duration: 0.8
        });
      } else {
        gsap.to(block, {
          flex: 1,
          duration: 0.8,
          ease: "power3.out"
        });
        gsap.to(block.querySelector("img"), {
          filter: "blur(4px)",
          duration: 0.8
        });
      }
    });
  };

  return (
    <div className="flex w-full h-[400px] gap-2 overflow-hidden">
      {images.map((src, i) => (
        <div
          key={i}
          ref={(el) => (blocksRef.current[i] = el)}
          className="flex-1 cursor-pointer relative overflow-hidden"
          onClick={() => handleExpand(i)}
        >
          <img
            src={src}
            className="w-full h-full object-cover filter blur-md"
          />
        </div>
      ))}
    </div>
  );
};

export default ImageAccordion;
