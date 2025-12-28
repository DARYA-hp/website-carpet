import { useRouter } from "next/router";
import { TiShoppingCart } from "react-icons/ti";
import { useSelector } from "react-redux";
import { RootState } from "../redux/store";
function HomeHeader() {
  const router = useRouter();
  const { cartItems } = useSelector((state: RootState) => state.cart);
  const totalItems = cartItems.length;
  return (
    <>
      <div className="relative h-[90vh] w-full bg-[url('/4.jpg')] bg-cover bg-center">
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative z-50 flex items-center justify-between px-8 md:px-16 lg:px-24 h-[90px] md:h-[100px] bg-white/50 backdrop-blur-md shadow-md">
          <div className="flex items-center gap-3 md:gap-4">
            <div className="relative">
              <TiShoppingCart
                onClick={() => router.push("/cartBasket")}
                className="text-[26px] md:text-[28px] cursor-pointer text-red-800 hover:scale-110 transition" />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 w-[18px] h-[18px] md:w-[20px] md:h-[20px] rounded-full bg-red-800 text-white text-[11px] md:text-[12px] flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </div>
            <button onClick={() => router.push("/login")}
              className="lg:px-4 md:px-2  lg:py-2 md:py-1 rounded-2xl border border-red-800 text-red-800 hover:bg-red-800 hover:text-white transition " >
              Login </button>

            <button onClick={() => router.push("/signup")}
              className="lg:px-4 md:px-2  lg:py-2 md:py-1 rounded-2xl border border-red-800 text-red-800 hover:bg-red-800 hover:text-white transition ">
              Signup</button>
          </div>

          <ul className="flex flex-row lg:gap-10 lg:text-[22px]  text-red-900 md:gap-4 md:text-[18px]">
            <li onClick={() => router.push("/")} className="cursor-pointer hover:text-red-800 transition"> Home</li>
            <li onClick={() => router.push("/AllProducts")} className="cursor-pointer hover:text-red-800 transition"> Products</li>
            <li onClick={() => router.push("/about")} className="cursor-pointer hover:text-red-800 transition"> About Us</li>
          </ul>
          <p className=" lg:text-[34px] font-bold text-red-800 tracking-wide md:text-[24px] ">
            CARPET
          </p>
        </div>

        <div className="relative z-40 max-w-7xl mx-auto px-8 md:px-16 lg:px-24 md:pt-16 lg:pt-40">
          <h1 className=" md:text-[36px] lg:text-[48px] font-bold text-white leading-tight lg:w-[600px] md:w-[450px]">
            Best Handmade Rugs & Carpets For Every Home
          </h1>

          <p className="mt-6 lg:text-[18px] md:text-[16px] lg:text-[18px] text-gray-200 lg:w-[520px] md:w-[450px]">
            Contemporary and traditional styles, handwoven by masters. Visit our showroom to explore the full collection.
          </p>

          <button onClick={() => router.push("/AllProducts")}
            className="mt-8 lg:text-[20px] md:text-[16px] lg:px-6 md:px-5 lg:py-4 md:py-3 rounded-2xl border-2 border-white text-white hover:bg-white hover:text-red-800 transition-all duration-300 " >
            Visit Our Showroom
          </button>
        </div>
      </div>
    </>
  )
}

export default HomeHeader;

