export default function Email() {
    return (
      <>
        <div className="bg-[rgba(249,250,251,1)] text-center p-[20px_0]">
          <h4 className="font-bold text-[18px]">Подпишитесь на рассылку</h4>
          <p className="text-[rgba(106,111,117,1)]">
            Регулярные скидки и спецпредложения, а так же новости компании.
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
      </>
    );
}