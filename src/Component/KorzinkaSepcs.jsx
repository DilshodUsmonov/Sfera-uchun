import React from "react";

const KorzinkaSepcs = () => {
  return (
    <div className="  bg-white p-6 rounded-2xl shadow-sm">
      {/* Tabs */}
      <div className="flex gap-8 border-b pb-2 text-gray-600 text-sm font-medium">
        <button className="text-blue-600 border-b-2 border-blue-600 pb-2">
          Характеристики
        </button>
        <button className="hover:text-blue-600 pb-2">О товаре</button>
        <button className="hover:text-blue-600 pb-2">Доставка и оплата</button>
      </div>

      {/* Title */}
      <h2 className="text-gray-800 font-semibold text-lg mt-5">
        Характеристики товара «Дрель-шуруповерт аккумуляторная MAKITA DF
        347DWE14 B 1,5 А/ч»
      </h2>

      {/* Specifications */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 mt-4 text-sm text-gray-700">
        {/* Left Column */}
        <div className="space-y-2">
          <div className="flex justify-between border-b pb-1">
            <span>Тип товара</span>
            <span className="font-medium">Дрель-шуруповерт</span>
          </div>
          <div className="flex justify-between border-b pb-1">
            <span>Бренд</span>
            <span className="font-medium">MAKITA</span>
          </div>
          <div className="flex justify-between border-b pb-1">
            <span>Назначение инструмента</span>
            <span className="font-medium">профессиональный</span>
          </div>
          <div className="flex justify-between border-b pb-1">
            <span>Мощность (Вт)</span>
            <span className="font-medium">18</span>
          </div>
          <div className="flex justify-between border-b pb-1">
            <span>Емкость АКБ (А/ч)</span>
            <span className="font-medium">1,5</span>
          </div>
          <div className="flex justify-between border-b pb-1">
            <span>Крутящий момент макс. (Н/м)</span>
            <span className="font-medium">30</span>
          </div>
          <div className="flex justify-between border-b pb-1">
            <span>Напряжение аккумулятора (В)</span>
            <span className="font-medium">14,4</span>
          </div>
          <div className="flex justify-between border-b pb-1">
            <span>Цвет</span>
            <span className="font-medium">синий</span>
          </div>
          <div className="flex justify-between border-b pb-1">
            <span>Диаметр патрона мин. (мм)</span>
            <span className="font-medium">1,5</span>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-2">
          <div className="flex justify-between border-b pb-1">
            <span>Диаметр патрона макс. (мм)</span>
            <span className="font-medium">10</span>
          </div>
          <div className="flex justify-between border-b pb-1">
            <span>Скорость вращения I (об/мин)</span>
            <span className="font-medium">400</span>
          </div>
          <div className="flex justify-between border-b pb-1">
            <span>Скорость вращения II (об/мин)</span>
            <span className="font-medium">1400</span>
          </div>
          <div className="flex justify-between border-b pb-1">
            <span>Диаметр сверления дерева макс. (мм)</span>
            <span className="font-medium">15</span>
          </div>
          <div className="flex justify-between border-b pb-1">
            <span>Диаметр сверления металла макс. (мм)</span>
            <span className="font-medium">25</span>
          </div>
          <div className="flex justify-between border-b pb-1">
            <span>Тип двигателя</span>
            <span className="font-medium">щеточный</span>
          </div>
          <div className="flex justify-between border-b pb-1">
            <span>Вес (кг)</span>
            <span className="font-medium">1,4</span>
          </div>
          <div className="flex justify-between border-b pb-1">
            <span>Тип патрона</span>
            <span className="font-medium">быстрозажимной</span>
          </div>
          <div className="flex justify-between border-b pb-1">
            <span>Тип аккумулятора</span>
            <span className="font-medium">Li-Ion</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KorzinkaSepcs;
