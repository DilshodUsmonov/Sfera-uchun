import React from "react";
import { CreditCard, List, Truck, Percent } from "lucide-react";

export default function FeatureBar() {
  const features = [
    {
      id: 1,
      icon: <CreditCard className="w-6 h-6 text-blue-500" />,
      text: "Оплата любым удобным способом",
    },
    {
      id: 2,
      icon: <List className="w-6 h-6 text-blue-500" />,
      text: "Большой выбор товаров в каталоге",
    },
    {
      id: 3,
      icon: <Truck className="w-6 h-6 text-blue-500" />,
      text: "Осуществляем быструю доставку",
    },
    {
      id: 4,
      icon: <Percent className="w-6 h-6 text-blue-500" />,
      text: "Делаем скидки на крупные покупки",
    },
  ];

  return (
    <div className=" mx-auto mt-8  py-4 mb-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-gray-200">
        {features.map((feature) => (
          <div
            key={feature.id}
            className="flex items-center justify-center gap-3 py-3 px-4"
          >
            {feature.icon}
            <span className="text-sm text-gray-700">{feature.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
