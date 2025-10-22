export default function Banners(item) {
    return (
      <>
        <div
          className="relative rounded-xl overflow-hidden group cursor-pointer"
        >
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-all duration-300"></div>
          <div className="absolute bottom-12 left-10 text-black  ">
            <h3 className="text-lg font-semibold size-[22px] w-[100px]">
              {item.title}
            </h3>
            <span className="bg-black/70 px-3 py-1 rounded-md text-sm mt-10 inline-block text-white">
              {item.discount}
            </span>
          </div>
        </div>
      </>
    );
}