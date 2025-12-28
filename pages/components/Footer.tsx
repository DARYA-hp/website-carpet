import { useRouter } from "next/router";
function Footer() {
  const router = useRouter();
  return (
    <>
      <div className="bg-[#f3e8eb] lg:pt-24 lg:pb-16 md:pt-12 md:pb-6">
        <div className=" lg:px-36 md:px-20 grid grid-cols-1 md:grid-cols-4 lg:gap-8 md:gap-12">
          <div>
            <p className="lg:text-[38px] md:text-[26px] font-extrabold text-red-800 tracking-wide">CARPET</p>
            <p className="mt-3 w-52 text-gray-600 lg:text-[15px] md:text-[13px] leading-relaxed">Premium handmade carpets inspired by timeless Iranian craftsmanship.</p>
          </div>
          <div>
            <p className="text-red-800 font-semibold lg:text-[18px] md:text-[16px]  mb-3">SHOWROOM</p>
            <ul className="flex flex-col gap-2  lg:text-[15px] md:text-[13px]  text-gray-700">
              <li onClick={() => router.push("/AllProducts")} className="cursor-pointer hover:text-red-800 transition">All Products</li>
              <li className="hover:text-red-800 transition cursor-pointer">Address</li>
              <li className="hover:text-red-800 transition cursor-pointer">Area Services</li>
            </ul>
          </div>
          <div>
            <p className="text-red-800 font-semibold lg:text-[18px] md:text-[16px]  mb-3">RESOURCES</p>
            <ul className="flex flex-col gap-2  lg:text-[15px] md:text-[13px]  text-gray-700">
              <li className="hover:text-red-800 transition cursor-pointer">Blog</li>
              <li className="hover:text-red-800 transition cursor-pointer">Network</li>
            </ul>
          </div>
          <div>
            <p className="text-red-800 font-semibold lg:text-[18px] md:text-[16px]  mb-3">GET IN TOUCH</p>
            <ul className="flex flex-col gap-2  lg:text-[15px] md:text-[13px]  text-gray-700">
              <li className="hover:text-red-800 transition cursor-pointer">Contact Us</li>
              <li className="hover:text-red-800 transition cursor-pointer">Delivery</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 md:mt-16 text-center text-[12px] sm:text-[13px] text-gray-500">© 2025 CARPET. All rights reserved.</div>
      </div>
    </>
  )
}

export default Footer;
