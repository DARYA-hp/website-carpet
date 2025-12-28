import { useRouter } from "next/router";
import { LatestProduct } from "../Arrays/Array";
import Footer from "../components/Footer";

function LatestDetails() {
  const router = useRouter();
  const { id } = router.query

  const product = LatestProduct.find(
    (item) => item.id === Number(id)
  )

  if (!product) return <p>Product not found</p>

  return (
    <>
      <div className="flex items-center justify-between px-6 sm:px-12 md:px-24 h-[90px] sm:h-[100px] bg-[#ecdfe2]">
        <div className="flex gap-2">
          <button onClick={() => router.push("/login")}
            className="px-4 py-2 text-sm sm:text-base border border-red-800 text-red-800 rounded-xl hover:bg-red-800 hover:text-white transition">
            Login</button>
          <button
            onClick={() => router.push("/signup")}
            className="px-4 py-2 text-sm sm:text-base border border-red-800 text-red-800 rounded-xl hover:bg-red-800 hover:text-white transition">
            Signup </button>
        </div>
        <ul className="hidden sm:flex gap-8 md:gap-12 text-[16px] md:text-[20px] font-semibold text-red-800">
          <li onClick={() => router.push("/")} className="cursor-pointer">HomePage</li>
          <li onClick={() => router.push("/AllProducts")} className="cursor-pointer">Products</li>
          <li onClick={() => router.push("/about")} className="cursor-pointer">About Us</li>
        </ul>

        <p className="text-[24px] sm:text-[28px] md:text-[30px] font-bold text-red-800">  CARPET </p>
      </div>
      <div className="flex justify-center px-6 sm:px-12 py-12">
        <div className="w-full sm:w-[520px] md:w-[600px] rounded-3xl py-8 sm:py-10 flex flex-col items-center gap-6 border-2 border-red-800 bg-white">
          <img src={product.img}
            className="w-full sm:w-[460px] md:w-[520px] h-[360px] sm:h-[420px] md:h-[480px] object-cover rounded-3xl"/>
          <h1 className="text-lg sm:text-xl md:text-2xl text-red-900 font-bold text-center px-4"> {product.title}</h1>
          <p className="text-sm sm:text-base md:text-[17px] text-red-900 text-center px-6 leading-relaxed">  {product.text}</p>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default LatestDetails

