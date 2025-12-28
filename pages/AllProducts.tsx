import { useSelector, useDispatch } from "react-redux";
import { RootState } from "./redux/store";
import { setCategory, setPriceRange } from "./redux/productsSlice";
import { useRouter } from "next/router";
import Footer from "./components/Footer";
import { ALL_PRODUCTS } from "./Arrays/Array";
import { useState } from "react";
import { TiShoppingCart } from "react-icons/ti";
import { addToCart } from "./redux/cartSlice";
function AllProducts() {
  const dispatch = useDispatch();
  const { category, priceRange } = useSelector((state: RootState) => state.products);
  const { cartItems } = useSelector((state: RootState) => state.cart)
  const totalItems = cartItems.length
  const router = useRouter()
  const [search, setSearch] = useState("")
  const filtered = ALL_PRODUCTS.filter((item) => {
    const matchCategory = category === "all" || item.type === category;
    let matchPrice = true;
    if (priceRange === "0-2000") matchPrice = item.price <= 2000
    if (priceRange === "2000-5000") matchPrice = item.price > 2000 && item.price <= 5000
    if (priceRange === "5000+") matchPrice = item.price > 5000
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase())
    return matchCategory && matchPrice && matchSearch
  })
  return (
    <>
      <div className="sticky top-0 z-50 flex items-center justify-between h-[90px] px-8 lg:px-24 bg-white/80 backdrop-blur-md shadow-md">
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
            className="px-4 py-2 rounded-xl border border-red-800 text-red-800 hover:bg-red-800 hover:text-white transition">
            Login</button>
          <button onClick={() => router.push("/signup")}
            className="px-4 py-2 rounded-xl border border-red-800 text-red-800 hover:bg-red-800 hover:text-white transition" >
            Signup </button>
        </div>
        <ul className="hidden md:flex gap-10 text-[16px] font-medium text-gray-700">
          <li onClick={() => router.push("/")} className="cursor-pointer hover:text-red-800 transition">Home</li>
          <li onClick={() => router.push("/AllProducts")} className="cursor-pointer hover:text-red-800 transition">Products</li>
          <li onClick={() => router.push("/about")} className="cursor-pointer hover:text-red-800 transition">About Us</li>
        </ul>
        <p className="text-[26px] lg:text-[30px] font-extrabold text-red-800 tracking-wide"> CARPET</p>
      </div>
      <div className=" px-6 lg:px-24 md:px-20 py-10 flex flex-col md:flex-row gap-4 md:gap-6 items-center justify-between bg-white rounded-2xl shadow-[#f87979] shadow-xl mt-8">
        <input type="text" placeholder="Search products..." value={search}  onChange={(e) => setSearch(e.target.value)}
          className="w-full md:flex-1 border-2 border-red-800 rounded-2xl px-5 py-3 text-red-800 font-semibold outline-none focus:ring-2 focus:ring-red-800 transition"/>
        <select className="w-full md:w-auto border-2 border-red-800 rounded-2xl px-4 py-3 font-semibold text-red-800"
          value={category} onChange={(e) => dispatch(setCategory(e.target.value))}>
          <option value="all">All Types</option>
          <option value="iranian">Iranian</option>
          <option value="arabic">Arabic</option>
          <option value="modern">Modern</option>
        </select>
        <select className="w-full md:w-auto border-2 border-red-800 rounded-2xl px-4 py-3 font-semibold text-red-800"
          value={priceRange}  onChange={(e) => dispatch(setPriceRange(e.target.value))} >
          <option value="all">All Prices</option>
          <option value="0-2000">0 - 2000</option>
          <option value="2000-5000">2000 - 5000</option>
          <option value="5000+">5000+</option>
        </select>
      </div>
      <div className="px-6  lg:px-24 md:px-20 py-14 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {filtered.map((item) => (
          <div  key={item.id} className="bg-white rounded-3xl shadow-md hover:shadow-2xl hover:-translate-y-6 transition-all duration-500 p-4 flex flex-col items-center">
            <img src={item.img} alt={item.name} onClick={() => router.push(`/product-details/${item.id}`)}
              className="w-full h-[240px] md:h-[220px] object-cover rounded-2xl cursor-pointer hover:scale-105 transition-transform duration-500" />
            <p className="mt-4 text-center font-bold text-red-950 lg:text-lg md:text-md"> {item.name} </p>
            <p className="mt-2 text-red-800 font-semibold lg:text-lg md:text-md"> {item.price} $ </p>
            <TiShoppingCart onClick={() => dispatch(addToCart(item))} className="mt-3 text-2xl text-red-800 cursor-pointer hover:text-red-900 transition" />
          </div>
        ))}
      </div>
      <Footer />
    </>
  )
}
export default AllProducts
