import Footer from "@/pages/components/Footer";
import { useRouter } from "next/router";
import { useSelector } from "react-redux";
import { TiShoppingCart } from "react-icons/ti";
import { RootState } from "./redux/store";
function About() {
  const router = useRouter();
  const { cartItems } = useSelector((state: RootState) => state.cart);
  const totalItems = cartItems.length;
  return (
    <>
      <div className="relative z-50 flex items-center justify-between h-[90px] px-8 md:px-16 lg:px-24 bg-white/80 backdrop-blur-md shadow-md">
        <div className="flex items-center gap-4">
          <div className="relative">
            <TiShoppingCart onClick={() => router.push("/cartBasket")}
              className="text-[26px] cursor-pointer text-red-800 hover:scale-110 transition"/>
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 w-[18px] h-[18px] rounded-full bg-red-800 text-white text-[11px] flex items-center justify-center">
                {totalItems} </span>
            )}
          </div>
          <button onClick={() => router.push("/login")}
            className="px-4 py-2 rounded-xl border border-red-800 text-red-800 hover:bg-red-800 hover:text-white transition" >
            Login </button>
          <button onClick={() => router.push("/signup")}
            className="px-4 py-2 rounded-xl border border-red-800 text-red-800 hover:bg-red-800 hover:text-white transition" >
            Signup </button>
        </div>
        <ul className="hidden md:flex gap-10 text-[17px] font-medium text-gray-700">
          <li onClick={() => router.push("/")} className="cursor-pointer hover:text-red-800 transition">  Home</li>
          <li onClick={() => router.push("/AllProducts")} className="cursor-pointer hover:text-red-800 transition"> Products </li>
          <li onClick={() => router.push("/about")} className="cursor-pointer hover:text-red-800 transition"> About Us </li>
        </ul>
        <p className="text-[28px] lg:text-[32px] font-extrabold text-red-800 tracking-wide"> CARPET </p>
      </div>

      <div className="max-w-7xl mx-auto px-8 md:px-16 lg:px-24 py-20 flex flex-col md:flex-row gap-16 items-center">
        <div className="flex gap-6">
          <img src="/30 (3).jpg" className="h-[300px] lg:h-[340px] w-[240px] lg:w-[280px] rounded-3xl object-cover shadow-lg"/>
          <div className="flex flex-col gap-6">
            <img src="/30 (2).jpg"  className="h-[240px] lg:h-[280px] w-[240px] lg:w-[280px] rounded-3xl object-cover shadow-lg"/>
            <img src="/30 (1).jpg" className="h-[240px] lg:h-[280px] w-[240px] lg:w-[280px] rounded-3xl object-cover shadow-lg" />
          </div>
        </div>
        <div className="max-w-[520px] flex flex-col gap-10 text-center md:text-left">
          <h1 className="text-3xl lg:text-4xl font-bold text-red-900"> About Us </h1>
          <p className="text-[18px] lg:text-[20px] text-red-900 leading-8">
            We specialize in premium Iranian, Arabic, and Modern carpets, bringing together rich cultural heritage and contemporary design. Our collections are crafted with exceptional attention to detail, using high-quality materials and timeless techniques passed down through generations. </p>
          <button onClick={() => router.push("/")}
            className="w-[180px] border-2 border-red-800 px-6 py-2 rounded-2xl text-red-900 hover:bg-red-800 hover:text-white transition self-center md:self-start" >
            Back Home</button>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default About
