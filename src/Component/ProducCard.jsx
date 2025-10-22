import { ShoppingCart, Heart, BarChart } from "lucide-react";
export default function ProducCard(props) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200 p-4 flex flex-col min-w-[250px]">
      <div className="relative mb-3">
        {props.tag && (
          <span
            className={`absolute top-2 left-2 px-2 py-1 text-xs rounded-md font-semibold ${
              props.tag === "распродажа"
                ? "bg-red-100 text-red-600"
                : "bg-green-100 text-green-600"
            }`}
          >
            {props.tag}
          </span>
        )}
        <img
          src={props.image}
          alt={props.title}
          className="w-full h-40 object-contain"
        />
      </div>

      <p className="text-gray-400 text-xs mb-1">{props.article}</p>
      <h3 className="text-sm font-medium leading-tight mb-2 h-[50px]">{props.title}</h3>

      <div className="flex items-center gap-2 mb-2">
        {props.oldPrice && (
          <span className="text-gray-400 line-through text-sm">
            {props.oldPrice}
          </span>
        )}
        <span className="text-blue-600 font-semibold">{props.price}</span>
        {props.discount && (
          <span className="bg-green-600 text-sm font-medium text-white p-1 rounded-md">
            {props.discount}
          </span>
        )}
      </div>

      <div className="mt-auto flex items-center justify-between">
        <button className="flex items-center gap-2 bg-blue-600 text-white text-sm px-4 py-2 rounded-md hover:bg-blue-700 transition">
          <ShoppingCart size={16} /> Купить
        </button>

        <div className="flex items-center gap-3 text-gray-500">
          <Heart className="cursor-pointer hover:text-red-500" size={18} />
          <BarChart className="cursor-pointer hover:text-blue-500" size={18} />
        </div>
      </div>
    </div>
  );
}
