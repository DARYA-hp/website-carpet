import { useSelector, useDispatch } from "react-redux";
import { RootState } from "./redux/store";
import { incrementQty, decrementQty, removeFromCart } from "./redux/cartSlice";
import { useRouter } from "next/router";
import Footer from "./components/Footer";
import { TiShoppingCart } from "react-icons/ti";
function CartBasket() {
  const router = useRouter();
  const dispatch = useDispatch();
  const { cartItems } = useSelector((state: RootState) => state.cart);
  const totalItems = cartItems.length;
  const totalPrice = cartItems.reduce(
    (total: number, item: any) => total + item.price * item.qty,
    0
  )

  return (
    <>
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
      <div className="max-w-7xl mx-auto px-6 md:px-24 py-16">
        <h1 className="text-3xl md:text-4xl font-bold text-red-900 mb-12"> Shopping Cart</h1>
        {cartItems.length === 0 ? (
          <p className="text-xl text-red-800">Your cart is empty</p>
        ) : (
          <>
            <div className="flex flex-col gap-8">
              {cartItems.map((item: any) => (
                <div key={item.id} className="flex flex-col md:flex-row md:items-center md:justify-between border-2 border-red-800 rounded-3xl p-6 bg-white shadow-sm hover:shadow-xl transition">
                  <div className="flex items-center gap-6">
                    <img src={item.img} alt={item.name} className="w-[120px] h-[120px] rounded-2xl object-cover" />
                    <div>
                      <p className="text-xl font-bold text-red-900">{item.name}</p>
                      <p className="text-red-800 mt-2 font-semibold"> {item.price} $</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 mt-6 md:mt-0">
                    <button onClick={() => dispatch(decrementQty(item.id))} className="w-[35px] h-[35px] border-2 border-red-800 rounded-lg text-red-800 font-bold hover:bg-red-800 hover:text-white transition">
                      −</button>
                    <span className="text-xl font-bold text-red-900"> {item.qty}</span>
                    <button onClick={() => dispatch(incrementQty(item.id))} className="w-[35px] h-[35px] border-2 border-red-800 rounded-lg text-red-800 font-bold hover:bg-red-800 hover:text-white transition">
                      +</button>
                  </div>
                  <p className="mt-4 md:mt-0 text-xl font-semibold text-red-900">{item.price * item.qty} $ </p>
                  <button onClick={() => dispatch(removeFromCart(item.id))} className="text-2xl text-red-800 font-bold hover:text-red-900 transition mt-4 md:mt-0" >
                    × </button>
                </div>
              ))}
            </div>
            <div className="flex justify-end mt-12">
              <div className="border-2 border-red-800 rounded-3xl p-6 w-full md:w-[350px] shadow-lg">
                <p className="text-xl text-red-900 flex justify-between">
                  <span>Total Price:</span>
                  <span className="font-bold">{totalPrice} $</span>
                </p>
                <button className="mt-6 w-full py-3 rounded-2xl bg-red-800 text-white text-xl font-semibold hover:bg-red-900 transition">
                  Checkout </button>
              </div>
            </div>
          </>
        )}
      </div>
      <Footer />
    </>
  )
}

export default CartBasket;


