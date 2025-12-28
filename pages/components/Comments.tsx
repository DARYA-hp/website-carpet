import { useRef, useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "swiper/css";
import "swiper/css/navigation";
import { Customers } from "../Arrays/Array";
function Comments() {
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const [swiperInstance, setSwiperInstance] = useState<any>(null);

  useEffect(() => {
    if (swiperInstance && prevRef.current && nextRef.current) {
      swiperInstance.params.navigation.prevEl = prevRef.current;
      swiperInstance.params.navigation.nextEl = nextRef.current;
      swiperInstance.navigation.init();
      swiperInstance.navigation.update();
    }
  }, [swiperInstance]);

  return (
    <>
      <div className="lg:py-20 md:py-12 bg-[#fafafa]">
        <h2 className="text-center lg:text-[36px] md:text-[30px] text-red-800 font-bold ">What Our Customers Say</h2>
        <div className="relative px-4  md:px-40 mx-auto lg:mt-12 md:mt-8 flex items-center">
          <button ref={prevRef} className="z-10 mr-4  w-10 h-10  rounded-full flex items-center justify-center bg-red-800 text-white shadow-lg hover:bg-red-700 hover:scale-110 transition-all duration-300">
            <FaChevronLeft size={18} />
          </button>
          <div className="flex-1 overflow-hidden">
            <Swiper
              modules={[Navigation]}
              slidesPerView={1}
              spaceBetween={20}
              breakpoints={{
                640: { slidesPerView: 1, spaceBetween: 20 }, 768: { slidesPerView: 2, spaceBetween: 30 }, 1024: { slidesPerView: 2, spaceBetween: 30 },
              }}
              onSwiper={setSwiperInstance}
              allowTouchMove={true}>
              {Customers.map((item, index) => (
                <SwiperSlide key={index}>
                  <div className="group lg:h-[280px] md:h-[230px]  lg:w-[520px] lg:flex lg:flex-col items-center justify-center gap-4 rounded-3xl p-6  bg-white border border-gray-200 hover:shadow-2xl transition-all duration-300">
                    <img src={item.img} alt={item.name} className="lg:w-[140px] lg:h-[120px]  rounded-3xl object-contain border-4 border-red-800" />
                    <p className="text-[14px] text-gray-600 text-center leading-relaxed">“ {item.idea} ”</p>
                    <p className="text-[18px] sm:text-[20px] text-red-900 font-bold">{item.name}</p>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
          <button ref={nextRef} className="z-10 ml-4  w-10 h-10 rounded-full flex items-center justify-center bg-red-800 text-white shadow-lg hover:bg-red-700 hover:scale-110 transition-all duration-300">
            <FaChevronRight size={18} />
          </button>
        </div>
      </div>
    </>
  )
}
export default Comments

