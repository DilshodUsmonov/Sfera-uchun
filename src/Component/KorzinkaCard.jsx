import React from "react";
export default function KorzinkaCard() {
  return (
    <div className="max-w-md mx-auto bg-white rounded-2xl shadow-md p-6 space-y-6">
      {/* Product Info */}
      <div className="space-y-2 text-gray-700 text-sm">
        <div className="flex justify-between border-b pb-1">
          <span className="text-gray-500">Тип товара</span>
          <span className="font-medium">Дрель-шуруповерт</span>
        </div>
        <div className="flex justify-between border-b pb-1">
          <span className="text-gray-500">Бренд</span>
          <span className="font-medium">MAKITA</span>
        </div>
        <div className="flex justify-between border-b pb-1">
          <span className="text-gray-500">Назначение инструмента</span>
          <span className="font-medium">профессиональный</span>
        </div>
        <div className="flex justify-between border-b pb-1">
          <span className="text-gray-500">Мощность (Вт)</span>
          <span className="font-medium">18</span>
        </div>
        <div className="flex justify-between border-b pb-1">
          <span className="text-gray-500">Емкость АКБ (А/ч)</span>
          <span className="font-medium">1,5</span>
        </div>
        <div className="flex justify-between border-b pb-1">
          <span className="text-gray-500">Крутящий момент макс. (Н/м)</span>
          <span className="font-medium">30</span>
        </div>
        <div className="flex justify-between border-b pb-1">
          <span className="text-gray-500">Напряжение аккумулятора (В)</span>
          <span className="font-medium">14,4</span>
        </div>

        <button className="text-blue-600 font-medium mt-2 hover:underline">
          Больше характеристик
        </button>
      </div>

      {/* Icons Section */}
      <div className="border rounded-xl p-4 space-y-3 text-gray-700 text-sm">
        <div className="flex items-center gap-2">
          <span>💳</span>
          <span>Оплата любым удобным способом</span>
        </div>
        <div className="flex items-center gap-2">
          <span>🛒</span>
          <span>Большой выбор товаров в каталоге</span>
        </div>
        <div className="flex items-center gap-2">
          <span>🚚</span>
          <span>Осуществляем быструю доставку</span>
        </div>
        <div className="flex items-center gap-2">
          <span>💰</span>
          <span>Делаем скидки на крупные покупки</span>
        </div>
      </div>
    </div>
  );
};


