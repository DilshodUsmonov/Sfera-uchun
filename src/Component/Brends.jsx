export default function Brends() {
    return (
      <>
        <div className="bg-[#F9FAFB] mt-10 w-full h-60 p-12">
          <h3 className="font-bold text-2xl mb-10">Популярные бренды</h3>
          <div className="flex justify-between g-2 w-full h-20 ">
            {[
              {
                image: "image 22.png",
              },
              {
                image: "image 19.png",
              },
              { image: "image 18.png" },
              {
                image: "image 17.png",
              },
              {
                image: "Frame 385.png",
              },
              {
                image: "image 20.png",
              },
              {
                image: "image 21.png",
              },
              {
                image: "image 23.png",
              },
            ].map((event) => {
              return (
                <div className="max-w-[210px] h-[80px] bg-white flex justify-center items-center p-2">
                  <img
                    src={event.image}
                    alt=""
                    className=" w-[152px] h-[32px]"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </>
    );
}