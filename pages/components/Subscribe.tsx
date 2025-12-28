import { useRouter } from "next/router";
function Subscribe() {
  const router = useRouter();
  return (
    <>
    <div className="lg:py-20 md:py-10">
      <div className="relative lg:h-[400px]  md:h-[380px] w-full bg-[url('/3.jpg')] bg-cover bg-center flex items-center justify-center">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 lg:w-[65%] md:w-[65%]  flex flex-col items-center justify-center gap-3 sm:gap-4 bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl px-6 sm:px-8 md:px-10 py-6 sm:py-8 md:py-10 text-center">
          <p className="lg:text-[38px] md:text-[30px]  font-bold text-red-900">Subscribe To Our Newsletters</p>
          <p className="text-gray-700 lg:text-[19px] md:text-[14px] leading-relaxed max-w-[90%] md:max-w-[600px]">
            Get the latest news and access to exclusive promotions directly in your inbox.
          </p>
          <button  onClick={() => router.push("/signup")}
            className="mt-3  lg:px-8  md:px-6 py-2  rounded-3xl bg-red-800 text-white font-semibold  hover:bg-[#456755] hover:scale-110 transition-all duration-300">
            Subscribe
          </button>
        </div>
      </div>
    </div>
    </>
  )
}

export default Subscribe;
