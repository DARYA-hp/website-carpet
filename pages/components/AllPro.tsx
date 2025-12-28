import { useRouter } from "next/router";
function AllPro() {
  const router = useRouter();
  return (
    <>
      <div className="lg:pt-20 md:pt-10">
        <div className="relative lg:h-[520px] md:h-[380px]  bg-[url('/18.jpg')] bg-cover bg-center flex items-center justify-center">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="relative z-10 lg:w-[65%] md:w-[65%]  flex flex-col items-center justify-center gap-6 bg-white/85 backdrop-blur-xl rounded-3xl shadow-2xl px-6 sm:px-10 md:px-12 py-10 sm:py-12 md:py-14 text-center">
            <h2 className="lg:text-[38px] md:text-[30px] font-bold text-red-800">Best Rugs & Carpets</h2>
            <p className="text-gray-700 lg:text-[19px] md:text-[14px] leading-relaxed max-w-[90%] md:max-w-[600px]">
              Discover the beauty of new Iranian carpets, blending traditional craftsmanship with contemporary designs.
            </p>
            <button
              onClick={() => router.push("/AllProducts")}
              className="mt-4 lg:px-6 md:px-4 py-2 rounded-2xl border-2 border-red-800 text-red-800 hover:bg-red-800 hover:text-white transition-all duration-300">
              All Products
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
export default AllPro;

