import React from "react";
import ProducCard from "./ProducCard";

const products = [
  {
    id: 1,
    title: "Набор гравировальных насадок Nozzle-Tok",
    article: "Артикул: XJ89YHQ0",
    oldPrice: "15 999 ₽",
    price: "12 789 ₽",
    discount: "-15%",
    tag: "",
    image: "Frame 38.png",
  },
  {
    id: 2,
    title: "Термостат для душа Torso V-6000",
    article: "Артикул: XJ89YHQ0",
    oldPrice: "3120 ₽",
    price: "260 ₽",
    discount: "-10%",
    tag: "распродажа",
    image: "Frame 38 (1).png",
  },
  {
    id: 3,
    title: "Аккумуляторный шуруповерт «Гладиатор»",
    article: "Артикул: XJ89YHQ0",
    oldPrice: "",
    price: "1 789 ₽",
    discount: "",
    tag: "",
    image: "Frame 38 (2).png",
  },
  {
    id: 4,
    title: "Унитаз подвесной Aragio с двойным сливом",
    article: "Артикул: XJ89YHQ0",
    oldPrice: "16 999 ₽",
    price: "12 789 ₽",
    discount: "-12%",
    tag: "новинка",
    image: "Frame 38 (3).png",
  },
  {
    id: 5,
    title: "Водно-дисперсионный клей Соя",
    article: "Артикул: XJ89YHQ0",
    oldPrice: "15 999 ₽",
    price: "12 789 ₽",
    discount: "-15%",
    tag: "xit",
    image: "Frame 38 (1).png",
  },
];

export default function ProductList() {
  return (
    <>
      <div className=" mb-4 mt-10">
        <h2 className="text-2xl font-bold text-gray-800 mb-10">
          Лучшие предложения
        </h2>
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

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 p-6">
        {products.map((product) => (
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
        ))}
      </div>
    </>
  );
}
