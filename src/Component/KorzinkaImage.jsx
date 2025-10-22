import React, { useState } from "react";

export default function KorzinkaImage() {
  const images = [
    "https://cdn.example.com/makita1.jpg",
    "https://cdn.example.com/makita2.jpg",
    "https://cdn.example.com/makita3.jpg",
    "https://cdn.example.com/makita4.jpg",
    "https://cdn.example.com/makita5.jpg",
    "https://cdn.example.com/makita6.jpg",
  ];

  const [selectedImage, setSelectedImage] = useState(images[2]); // Default — 3-chi rasm

  return (
    <div className="  w-[800px] flex flex-col md:flex-row items-start gap-4 max-w-3xl mx-auto bg-white rounded-xl shadow-sm">
      {/* Left Thumbnails */}
      <div className="flex md:flex-col gap-2 overflow-x-auto md:overflow-y-auto max-h-[500px]">
        {images.map((img, index) => (
          <button
            key={index}
            onClick={() => setSelectedImage(img)}
            className={`border-2 rounded-lg overflow-hidden w-16 h-16 flex-shrink-0 ${
              selectedImage === img
                ? "border-blue-500"
                : "border-transparent hover:border-gray-300"
            }`}
          >
            <img
              src={img}
              alt={`makita-${index}`}
              className="object-cover w-full h-full"
            />
          </button>
        ))}
      </div>

      {/* Main Image */}
      <div className="flex-1 flex items-center justify-center relative">
        <img
          src={selectedImage}
          alt="selected makita"
          className="w-full max-w-md object-contain rounded-lg"
        />

        
       
      </div>
    </div>
  );
};


