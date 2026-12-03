
import { useState, useEffect } from "react";

const leftImages = [
  "/slider/optimized/hero-slide-01.jpg",
  "/slider/optimized/hero-slide-01.png",
  "/slider/optimized/hero-slide-02.jpg",
];

const rightImages = [
  "/slider/ISA04975_1.png",
  "/slider/ISA05065_1.png",
  "/slider/ISA05764_1.png",
];




function Carousel({ images, left } : {images : string[], left? : boolean}) {
  const [activeIndex, setActiveIndex] = useState(0);

  // Autoplay
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) =>
        (prevIndex + 1) % images.length
      );
    }, 3000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="min-w-0 w-full py-10 sm:py-15 sm:px-6">
      <div className={`relative sm:aspect-4/5 w-full overflow-hidden rounded-2xl bg-gray-100 ${left ? 'shadow-img' : 'shadow-img2'}`}>
        <div
          className="flex h-full transition-transform duration-500 ease-in-out"
          style={{
            transform: `translateX(-${activeIndex * 100}%)`,
          }}
        >
          {images.map((image, index) => (
            <div
              key={index}
              className="h-full w-full shrink-0"
            >
              <img
                src={image}
                alt={`Slide ${index + 1}`}
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Pagination dots */}
      <div className="mt-5 flex items-center justify-center gap-1.5">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(index)}
            className={`h-2 w-2 rounded-full transition-all duration-300 ${
              activeIndex === index
                ? "bg-[#493a2e]"
                : "bg-[#e8e4da]"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default function ImageCarousel() {
  return (
    <section className="mx-auto grid w-full max-w-300 grid-cols-1  px-5 sm:grid-cols-2 sm:gap-6">
      <Carousel images={leftImages} left />
      <Carousel images={rightImages} />
    </section>
  );
}
