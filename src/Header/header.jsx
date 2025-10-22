
import { X,Search, Heart, ShoppingCart, User, Gift, Menu } from "lucide-react";
import { useState } from "react";
import { NavLink } from "react-router-dom";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <header className="border-b border-gray-200">
      <div className=" text-sm text-gray-600 ">
        <div className="flex justify-between items-center px-4 py-2 ">
          <Menu className="xl:hidden" />
          <ul className="flex flex-wrap gap-4 mr-10 lg:hide">
            <li>
              <NavLink to="/компании">О компании</NavLink>
            </li>
            <li>
              <NavLink to="/Оплата">Оплата</NavLink>
            </li>
            <li>
              <NavLink to="/Доставка">Доставка</NavLink>
            </li>
            <li>
              <NavLink to="/Возврат">Возврат</NavLink>
            </li>
            <li>
              <NavLink to="/Отзывы">Отзывы</NavLink>
            </li>
            <li>
              <NavLink to="/Вопрос-ответ">Вопрос-ответ</NavLink>
            </li>
            <li>
              <NavLink to="/Новости">Новости</NavLink>
            </li>
            <li>
              <NavLink to="/Контакты">Контакты</NavLink>
            </li>
          </ul>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500">
              Ежедневно, с 8:00 до 18:00
            </span>
            <span className="font-semibold text-gray-900">8 800 444 00 65</span>
            <button className="bg-blue-50 text-blue-700 font-semibold px-4 py-2 rounded-md hover:bg-blue-100 transition">
              ЗАКАЗАТЬ ЗВОНОК
            </button>
          </div>
        </div>
      </div>

      <div className="  flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-10">
          <img src="/logo 1.png" alt="Logo" className="h-10" />
          <button className="flex items-center gap-2 bg-blue-600  hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium">
            <Menu className="w-4 h-4" /> КАТАЛОГ
          </button>
        </div>

        <div className=" bg-blue-500 flex-1 mx-6 relative  p-1 rounded-md flex justify-between ">
          <input
            type="text"
            placeholder="Найти среди 50000 товаров. Например: Дрель Bosch"
            className="w-full bg-white border border-gray-300 rounded-md  px-5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button className=" m-4    hover:bg-blue-700 text-white h-full max-w-4 flex items-center  ">
            <Search className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-5">
          <button className="flex flex-col items-center text-sm text-gray-600 hover:text-blue-600">
            <Gift className="w-5 h-5" />
            <span>Все акции</span>
          </button>
          <button className="flex flex-col items-center text-sm text-gray-600 hover:text-blue-600">
            <User className="w-5 h-5" />
            <span>Войти</span>
          </button>
          <button className="flex flex-col items-center text-sm text-gray-600 hover:text-blue-600 relative">
            <Heart className="w-5 h-5" />
            <span>Избранное</span>
            <span className="absolute -top-1 right-1 bg-red-500 text-white text-xs px-1 rounded-full">
              2
            </span>
          </button>
          <button className="flex flex-col items-center text-sm text-gray-600 hover:text-blue-600 relative">
            <ShoppingCart className="w-5 h-5" />
            <span>Корзина</span>
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1 rounded-full">
              1
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
