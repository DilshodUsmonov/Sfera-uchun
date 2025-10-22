import React from "react";
import { ArrowRight } from "lucide-react";

export default function Categories() {
  const categories = [
    {
      id: 1,
      name: "Сантехника",
      image: "bath.png",
    },
    {
      id: 2,
      name: "Отделочные материалы",
      image: "materials.png",
    },
    {
      id: 3,
      name: "Электротовары",
      image: "electric.png",
    },
    {
      id: 4,
      name: "Инструменты",
      image: "drill.png",
    },
    {
      id: 5,
      name: "Столярные изделия",
      image: "wood.png",
    },
    {
      id: 6,
      name: "Общестроительные материалы",
      image: "brick.png",
    },
    {
      id: 7,
      name: "Все для сауны и бани",
      image: "sauna.png",
    },
  ];

  return (
    <div className=" mx-auto mt-10 mb-12">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-4">
        {categories.map((category) => (
          <div
            key={category.id}
            className="flex flex-col items-center justify-center bg-[#F3F4F5] p-4 rounded-2xl shadow-sm hover:shadow-md transition cursor-pointer"
          >
            <img
              src={category.image}
              alt={category.name}
              className="w-16 h-16 object-contain mb-2"
            />
            <p className="text-sm font-medium text-gray-800 text-center">
              {category.name}
            </p>
          </div>
        ))}

      
        <div className="flex flex-col items-center justify-center bg-gray-50 p-4 rounded-2xl shadow-sm hover:bg-gray-100 transition cursor-pointer">
          <div className="w-10 h-10 flex items-center justify-center bg-white rounded-full shadow">
            <ArrowRight className="w-5 h-5 text-gray-600" />
          </div>
          <p className="text-sm text-gray-700 mt-2">Перейти в каталог</p>
        </div>
      </div>
    </div>
  );
}
