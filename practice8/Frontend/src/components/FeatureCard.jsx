import { useEffect, useRef } from "react";
import gsap from "gsap";

import image1 from "../assets/image1.png";
import image2 from "../assets/image2.png";
import image3 from "../assets/image3.png";
import image4 from "../assets/image4.png";

const images = [image1, image2, image3, image4];

export default function MoreAboutMe() {
  const reelRef = useRef(null);

  useEffect(() => {
    const reel = reelRef.current;

    const totalWidth = reel.scrollWidth / 4; // because we have 4 sets now

    gsap.to(reel, {
      x: -totalWidth,
      duration: 6, // super fast
      ease: "linear",
      repeat: -1,
    });
  }, []);

  return (
    <div className="relative w-full overflow-hidden">
      <div
        ref={reelRef}
        className="flex w-max items-center"
      >
        {/* first set */}
        {images.map((src, index) => (
          <img
            key={`a-${index}`}
            src={src}
            alt=""
            className="w-[100px] h-[100px] object-contain mx-6"
          />
        ))}
        {/* second set */}
        {images.map((src, index) => (
          <img
            key={`b-${index}`}
            src={src}
            alt=""
            className="w-[100px] h-[100px] object-contain mx-6"
          />
        ))}
        {/* third set */}
        {images.map((src, index) => (
          <img
            key={`c-${index}`}
            src={src}
            alt=""
            className="w-[100px] h-[100px] object-contain mx-6"
          />
        ))}
        {/* fourth set */}
        {images.map((src, index) => (
          <img
            key={`d-${index}`}
            src={src}
            alt=""
            className="w-[100px] h-[100px] object-contain mx-6"
          />
        ))}
      </div>
    </div>
  );
}
