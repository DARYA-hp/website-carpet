import { useRouter } from "next/navigation";
import { PopularProducts } from "../Arrays/Array";
function Popular() {
  const router = useRouter();
  return (
    <>
      <div className="lg:py-20 md:py-10 bg-[#fafafa]">
        <div className="flex flex-col text-center items-center px-4 md:px-0">
          <h2 className="lg:text-[36px] md:text-[30px] font-bold text-red-800">Popular Products</h2>
          <p className="mt-4 lg:text-[18px] md:text-[16px] text-gray-600 max-w-2xl">
            Bring elegance and comfort to your home with our premium carpets. Crafted from high-quality fibers, featuring modern and classic designs.
          </p>
        </div>
        <div className="mt-12 sm:mt-16 max-w-7xl mx-auto px-4 sm:px-10 md:px-24 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-10 md:gap-12">
          {PopularProducts.map((item, index) => (
            <div key={index} className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-red-800 hover:shadow-2xl lg:hover:-translate-y-2 md:hover:-translate-y-7 transition-all duration-700">
              <div className="overflow-hidden">
                <img src={item.img} alt={item.title} className="lg:h-[350px] md:h-[280px] w-full object-cover group-hover:scale-105 transition duration-500" />
              </div>
              <div className="p-6 flex flex-col items-center text-center lg:gap-4 md:gap-2">
                <p className="text-red-800 lg:text-[20px] md:text-[17px] font-semibold">{item.title}</p>
                <p className=" text-gray-600 lg:text-[18px] md:text-[14px] leading-relaxed">{item.text}</p>
                <button onClick={() => router.push("/AllProducts")}
                  className="mt-4 lg:px-6 md:px-4 py-2 rounded-2xl border-2 font-bold border-red-800 text-red-800 hover:bg-red-800 hover:text-white transition-all duration-300">
                  View All
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default Popular;
