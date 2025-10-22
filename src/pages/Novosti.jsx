import Title from "../Component/Title";
import Card from "../Component/Card";

export default function Novosti() {
    return (
      <>
        <div>
          <Title title="Новости" />
          <div className=" flex justify-between">
            <div className="w-full max-w-[1268px] flex justify-between flex-wrap gap-8">
              {Array.from({ length: 12 }, (_, i) => {
                return (
                  <Card
                    key={i}
                    image="Rectangle 13.png"
                    title="Масштабное обновление каталога инструментов"
                    info="С радостью сообщаем вам о крупном пополнении нашего каталога инструментов."
                    date="5 Августа 2023"
                  />
                );
              })}
            </div>
            <div className="w-full max-w-[330px] flex flex-col gap-8 ">
              <div className=" h-auto  p-4  ">
                <h4 className="text-[23px] mb-3 font-bold">Рубрики</h4>
                <div className="w-full max-w-[280px]">
                  {Array.from({ length: 4 }, (_, i) => {
                    return (
                      <div className="flex justify-between items-center border-b-[1px] p-[20px_0]">
                        <span className="text-[16px] font-medium uppercase">
                          все публикации
                        </span>
                        <span className="rounded-full border-[1px] border-black/30 p-2 text-[14px]">
                          123
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="bg-[rgba(249,250,251,1)] text-center p-[20px_0]">
                <h4 className="font-bold text-[18px]">
                  Подпишитесь на рассылку
                </h4>
                <p className="text-[rgba(106,111,117,1)]">
                  Регулярные скидки и спецпредложения, а так же новости
                  компании.
                </p>
                <form action="button">
                  <input
                    type="email"
                    placeholder="Email"
                    className="w-full max-w-[281px] h-15 bg-white pl-3 mb-4"
                  />
                  <button className="bg-blue-400 text-center w-full max-w-[281px] h-[56px] text-white font-medium mb-4">
                    Подписаться
                  </button>
                  <div className="flex">
                    <input
                      type="checkbox"
                      className=" appearance-nonw-7 h-7 accent-blue-600 cursor-pointer "
                    />

                    <p className="text-[rgba(105,109,112,1)] text-[13px]">
                      Согласен с обработкой персональных данных в соответствии с
                      политикой конфиденциальности
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
          
        </div>
      </>
    );
}