export default function Footer() {
    return (
      <>
        <footer className="p-10 mb-20 bg-[rgba(243,244,245,1)] h-auto mt-20">
          <div className="flex justify-between mb-20">
            <div className="flex w-full max-w-[400px] justify-between items-center">
              <img src="logo 1.png" alt="logo" className="w-[215px] h-[54px]" />
              <p>ООО «Стройоптторг» </p>
            </div>
            <div className="flex justify-around  w-full max-w-[1000px]">
              <p>
                ИНН: 0901051787 <br /> КПП 090101001
              </p>
              <p>
                Email: <br /> info@stroiopttorg.ru
              </p>
              <p>
                8 800 444 00 65 <br /> Ежедневно, с 8:00 до 18:00
              </p>
              <button className="border-red-500 border-2 w-[214px] h-[41px] font-bold">
                Заказать звонок
              </button>
            </div>
          </div>

          <div className="flex justify-between">
            <div className="w-full max-w-[300px]">
              <h3 className="text-[18px] font-bold mb-4">Информация</h3>
              <ul className="flex justify-between ">
                <li>
                  <ul className="space-y-4">
                    <li>О компании</li>
                    <li>Доставка</li>
                    <li>Оплата</li>
                    <li>Отзывы</li>
                    <li>Возврат</li>
                  </ul>
                </li>
                <li>
                  <ul className="space-y-4">
                    <li>Вопрос-ответ</li>
                    <li>Новости</li>
                    <li>Контакты</li>
                    <li>Вход \ Регистрация</li>
                    <li>Все акции</li>
                  </ul>
                </li>
              </ul>
            </div>
            <div className="w-full max-w-[900px]">
              <h3 className="font-bold text-[18px] mb-4">Каталог</h3>
              <ul className="flex justify-between">
                <li>
                  <ul className="space-y-4">
                    <li>Общестроительные материалы</li>
                    <li>Все для сауны и бани</li>
                    <li>Инструмент</li>
                    <li>Отделочные материалы</li>
                    <li>Товары для дома, сада и огорода</li>
                  </ul>
                </li>
                <li>
                  <ul className="space-y-6">
                    <li>Электротовары</li>
                    <li>Сантехника</li>
                    <li>
                      Спецодежда и средства <br /> индивидуальной пожарной защиты
                    </li>
                  </ul>
                </li>

                <li>
                  <ul className="space-y-8">
                    <li>Водо-газоснабжение, <br /> отопление, вентиляция</li>
                    <li>Метизные, такелажные и скобяные <br /> изделия</li>
                  </ul>
                </li>
              </ul>
            </div>
          </div>
        </footer>
      </>
    );
}