import React from "react";
import ProducCard from "./ProducCard";

const products = [
  {
    id: 1,
    title: "Перфоратор универсальный Wander X645-46 GF 1450W",
    article: "Артикул: XJ89YHQ0",
    oldPrice: "15 999 ₽",
    price: "12 789 ₽",
    discount: "-15%",
    tag: "хит",
    image: "Frame 38.png",
  },
  {
    id: 2,
    title: "Смеситель Faris G-120 для раковины",
    article: "Артикул: XJ89YHQ0",
    oldPrice: "",
    price: "1 789 ₽",
    discount: "",
    tag: "хит",
    image: "Frame 38 (1).png",
  },
  {
    id: 3,
    title: "Триммерная леска «Спираль-100»",
    article: "Артикул: XJ89YHQ0",
    oldPrice: "312 ₽",
    price: "260 ₽",
    discount: "-10%",
    tag: "хит",
    image: "Frame 38 (2).png",
  },
  {
    id: 4,
    title: "Унитаз подвесной Aragio с двойным сливом",
    article: "Артикул: XJ89YHQ0",
    oldPrice: "15 999 ₽",
    price: "12 789 ₽",
    discount: "-12%",
    tag: "хит",
    image: "Frame 38 (3).png",
  },
  {
    id: 5,
    title: "Перфоратор универсальный Wander X645-46 GF 1450W",
    article: "Артикул: XJ89YHQ0",
    oldPrice: "15 999 ₽",
    price: "12 789 ₽",
    discount: "-15%",
    tag: "хит",
    image: "Frame 38.png",
  },
];



export default function BestSallers() {
  return (
    <>
      <div className=" mb-4">
        <h2 className="text-2xl font-bold text-gray-800 mb-10">Хиты продаж</h2>
        <div className="flex gap-2">
          {[
            "Все товары",
            "Инструменты",
            "Сантехника",
            "Для дома",
            "Для сада",
          ].map((tab, i) => (
            <button
              key={i}
              className={`px-4 py-2 rounded-lg text-sm border ${
                i === 0
                  ? "border-blue-500 text-blue-600"
                  : "border-gray-200 text-gray-500 hover:border-blue-300 hover:text-blue-600"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="flex overflow-x-auto scrollbar-hide lg:grid lg:grid-cols-4 xl:grid xl:grid-cols-5 gap-4 p-4">
        {products.map((product) => {
          return (
            <ProducCard
              key={product.id}
              id={product.id}
              title={product.title}
              article={product.article}
              image={product.image}
              tag={product.tag}
              discount={product.discount}
              price={product.price}
              oldPrice={product.oldPrice}
            />
          );
        })}
      </div>
    </>
  );
}
