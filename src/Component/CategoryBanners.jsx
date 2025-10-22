import React from "react";
import Banners from "./Banner";

const categories = [
  {
    title: "Метизные изделия",
    discount: "до -15%",
    image: "self.jpg",
  },
  {
    title: "Лакокрасочные материалы",
    discount: "до -30%",
    image: "fullshot.jpg",
  },
  {
    title: "Напольные покрытия",
    discount: "до -25%",
    image: "worker.jpg",
  },
  {
    title: "sde для отопления",
    discount: "до -30%",
    image: "tools.png",
  },
];

export default function CategoryBanners() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4 bg-white rounded-2xl shadow-md mb-10">
      {categories.map((item, i) => (
       <Banners title={item.title} discount ={item.discount} image = {item.image}/>
      ))}
    </div>
  );
}
