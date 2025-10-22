import { useState } from "react";
import { Heart, BarChart2 } from "lucide-react";

export default function KorzinkaActions() {
  const [count, setCount] = useState(1);

  return (
    <div className="w-[280px] h-[400px] bg-white p-5 rounded-2xl shadow-md border">
      {/* Artikul */}
      <p className="text-sm text-gray-500 mb-1">
        Артикул: <span className="font-medium">XJ89YHGO</span>
      </p>

      {/* In stock */}
      <p className="text-green-600 text-sm font-medium mb-2">В наличии</p>

      {/* Prices */}
      <div className="flex items-center gap-3 mb-2">
        <p className="text-2xl font-semibold text-gray-900">12 789 ₽</p>
        <p className="text-gray-400 line-through text-sm">15 989 ₽</p>
        <span className="text-green-600 text-sm bg-green-100 px-2 py-0.5 rounded-md">
          -15%
        </span>
      </div>

      {/* Quantity */}
      <div className="flex items-center gap-4 mb-4">
        <p className="text-gray-700 text-sm font-medium">Количество:</p>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setCount(Math.max(1, count - 1))}
            className="w-8 h-8 flex items-center justify-center bg-gray-200 rounded-md text-lg"
          >
            -
          </button>
          <span className="text-lg font-medium">{count}</span>
          <button
            onClick={() => setCount(count + 1)}
            className="w-8 h-8 flex items-center justify-center bg-gray-200 rounded-md text-lg"
          >
            +
          </button>
        </div>
      </div>

      {/* Add to Cart */}
      <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-md transition">
        ДОБАВИТЬ В КОРЗИНУ
      </button>

      {/* Buy in one click */}
      <button className="w-full mt-2 bg-blue-50 text-blue-700 font-medium py-2 rounded-md hover:bg-blue-100 transition">
        Купить в 1 клик
      </button>

      {/* Bottom actions */}
      <div className="flex items-center justify-between mt-3 text-gray-600">
        <button className="flex items-center gap-1 hover:text-blue-600">
          <Heart size={18} /> <span className="text-sm">В избранное</span>
        </button>
        <button className="flex items-center gap-1 hover:text-blue-600">
          <BarChart2 size={18} /> <span className="text-sm">Сравнить</span>
        </button>
      </div>
    </div>
  );
}
