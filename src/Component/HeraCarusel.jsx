import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function HeroSwiper() {
  const slides = [
    {
      id: 1,
      title: "Электроинструмент для любых нужд",
      subtitle:
        "У нас обновился ассортимент сантехники, мебели для ванной комнаты, а так же других сопутствующих товаров.",
      image: "hero-1.png",
    },
    {
      id: 2,
      title: "Качественные инструменты для ремонта",
      subtitle:
        "Широкий выбор инструментов, расходников и комплектующих для любых задач.",
      image: "hero-1.png",
    },
    {
      id: 3,
      title: "Надежно. Быстро. Удобно.",
      subtitle:
        "Мы доставляем по всей стране и гарантируем качество всех товаров.",
      image: "hero-1.png",
    },
  ];

  return (
    <div className="mx-auto mt-8">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 4000 }}
        loop={true}
        slidesPerView={1}
        className="rounded-lg overflow-hidden"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative w-full h-[500px] flex items-center justify-center text-white overflow-hidden">
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage: `url(${slide.image})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  transform: "scaleX(-1)", 
                }}
              ></div>


             
              <div className="relative z-10 max-w-2xl text-center px-6">
                <h2 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg">
                  {slide.title}
                </h2>
                <p className="text-lg md:text-xl mb-6 text-gray-200 drop-shadow">
                  {slide.subtitle}
                </p>
                <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-semibold transition">
                  ПЕРЕЙТИ К ТОВАРАМ
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
