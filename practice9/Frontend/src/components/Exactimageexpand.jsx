import React, { useEffect, useRef } from "react";
import gsap from "gsap";

const images = [
  {
    src: "https://picsum.photos/id/1015/600/800",
    title: "Hospital",
    description: "Modern hospital facilities with well-equipped labs and wards.",
  },
  {
    src: "https://picsum.photos/id/1016/600/800",
    title: "Mess for Students",
    description:
      "The menu is planned with care to ensure nutritious and balanced meals. Non-vegetarian food is prepared separately.",
  },
  {
    src: "https://picsum.photos/id/1018/600/800",
    title: "Sports Facilities",
    description: "State-of-the-art sports facilities including playgrounds and courts.",
  },
  {
    src: "https://picsum.photos/id/1020/600/800",
    title: "Craft Technology Design Center",
    description: "Hands-on workshops and labs for creative technology and craft.",
  },
];

const AccordionGallery = () => {
  const blocksRef = useRef([]);

  // Expand middle image on load
  useEffect(() => {
    expandImage(1);
  }, []);

  const expandImage = (index) => {
    blocksRef.current.forEach((block, i) => {
      const img = block.querySelector("img");
      const title = block.querySelector(".title");
      const desc = block.querySelector(".description");

      if (i === index) {
        gsap.to(block, { flex: 4, duration: 0.8, ease: "power3.out" });
        gsap.to(img, { filter: "blur(0px)", duration: 0.8 });
        gsap.to(title, { opacity: 0, duration: 0.5 }); // hide vertical title
        gsap.to(desc, { opacity: 1, duration: 0.8, delay: 0.2 });
      } else {
        gsap.to(block, { flex: 1, duration: 0.8, ease: "power3.out" });
        gsap.to(img, { filter: "blur(4px)", duration: 0.8 });
        gsap.to(title, {
          rotate: -90,
          top: "50%",
          left: "8px",
          x: 0,
          y: "-50%",
          opacity: 1,
          duration: 0.8,
        });
        gsap.to(desc, { opacity: 0, duration: 0.5 });
      }
    });
  };

  return (
    <div className="flex flex-col sm:flex-row w-full gap-2 overflow-hidden h-auto sm:h-[400px]">
      {images.map((item, i) => (
        <div
          key={i}
          ref={(el) => (blocksRef.current[i] = el)}
          className="relative flex-1 cursor-pointer overflow-hidden h-60 sm:h-auto"
          onClick={() => expandImage(i)}
        >
          <img
            src={item.src}
            className="w-full h-full object-cover filter blur-md"
          />
          {/* Vertical title vertically centered on blurred image */}
          <span className="title absolute top-1/2 left-2 -translate-y-1/2 text-white font-medium text-lg">
            {item.title}
          </span>
          {/* Bottom description on expanded image */}
          <div className="description absolute bottom-0 left-0 right-0 p-4 bg-black bg-opacity-50 text-white opacity-0">
            <h3 className="font-semibold text-lg">{item.title}</h3>
            <p className="text-sm mt-1">{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AccordionGallery;
