import { useRouter } from "next/router";
import { ALL_PRODUCTS } from "../Arrays/Array";
import Footer from "../components/Footer";
import { TiShoppingCart } from "react-icons/ti";
import { addToCart } from "../redux/cartSlice";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../redux/store";
function ProductDetails() {
  const router = useRouter();
  const { id } = router.query;
  const dispatch = useDispatch();
  const product = ALL_PRODUCTS.find((item) => item.id === Number(id))
  const { cartItems } = useSelector((state: RootState) => state.cart)
  const totalItems = cartItems.length

  if (!product) return <p>Product not found</p>

  return (
    <>
      <div className="flex items-center justify-between px-6 md:px-16 h-[90px] bg-[#ecdfe2]">
        <div className="flex items-center gap-3">
          <div className="relative">
            <TiShoppingCart
              onClick={() => router.push("/cartBasket")}
              className="text-[28px] cursor-pointer text-red-800 md:text-[24px]" />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 w-[18px] h-[18px] rounded-full bg-red-800 text-white text-[11px] flex items-center justify-center">
                {totalItems} </span>)}
          </div>
          <button onClick={() => router.push("/login")}
            className="border px-4 py-2 text-red-800 rounded-xl border-red-800 text-sm md:py-1 md:text-base">
            Login</button>
          <button onClick={() => router.push("/signup")}
            className="border px-4 py-2 text-red-800 rounded-xl border-red-800 text-sm md:py-1 md:text-base" >
            Signup </button>
        </div>
        <ul className="hidden md:flex gap-10 text-[18px] font-semibold text-red-800 md:text-[16px]">
          <li onClick={() => router.push("/")} className="cursor-pointer">Home</li>
          <li onClick={() => router.push("/AllProducts")} className="cursor-pointer">Products</li>
          <li onClick={() => router.push("/about")} className="cursor-pointer">About Us</li>
        </ul>
        <p className="text-[26px] md:text-[24px] font-bold text-red-800"> CARPET </p>
      </div>
      <div className="flex flex-row items-center justify-center px-6 md:px-16 py-12">
        <div className=" md: flex-row gap-10 border-2 border-red-800 rounded-3xl p-8">
          <img src={product.img} className="w-full md:w-[280px] h-[300px] object-cover rounded-3xl" />
          <div className="flex flex-col justify-between flex-1">
            <div>
              <h1 className="text-3xl font-bold text-red-900 md:text-2xl mt-2">  {product.name} </h1>
              <p className="text-xl text-red-800 mt-3"> {product.price} $ </p>
              <p className="mt-4 text-red-900">  Type: {product.type} </p>
            </div>
            <TiShoppingCart
              onClick={() => dispatch(addToCart(product))}
              className="text-[34px] cursor-pointer text-red-800 hover:scale-110 transition self-start mt-6" />
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default ProductDetails

