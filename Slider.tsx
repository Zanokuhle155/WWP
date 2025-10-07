
"use client";

import React, { useState, useEffect } from "react";

interface SliderProps {
  images: string[];
  title: string;
}

export default function Slider({ images, title }: SliderProps) {

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(
      () => setIndex((prev) => (prev + 1) % images.length),
      4000
    );
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="flex flex-col bg-white rounded-lg shadow-lg overflow-hidden">
      <div className="h-56 w-full relative">
        <img
          src={images[index]}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="bg-gray-800 text-white py-2 text-center font-bold">
        {title}
      </div>
    </div>
  );
};

// export default Slider;
