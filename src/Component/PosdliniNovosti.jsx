import Card from "./Card";

export default function PosdliniNovosti() {
    return (
      <>
        <div>
          <h3 className="text-[33px] font-bold mb-9">Последние новости</h3>
          <div className="flex justify-between">
            <Card
              image="Rectangle 13.png"
              title="Масштабное обновление каталога инструментов"
              info="С радостью сообщаем вам о крупном пополнении нашего каталога инструментов."
              date="5 Августа 2023"
            />
            <Card   
              image="Rectangle 13.png"
              title="Масштабное обновление каталога инструментов"
              info="С радостью сообщаем вам о крупном пополнении нашего каталога инструментов."
              date="5 Августа 2023"
            />
            <Card
              image="Rectangle 13.png"
              title="Масштабное обновление каталога инструментов"
              info="С радостью сообщаем вам о крупном пополнении нашего каталога инструментов."
              date="5 Августа 2023"
            />
            <Card
              image="Rectangle 13.png"
              title="Масштабное обновление каталога инструментов"
              info="С радостью сообщаем вам о крупном пополнении нашего каталога инструментов."
              date="5 Августа 2023"
            />
          </div>
        </div>
      </>
    );
}