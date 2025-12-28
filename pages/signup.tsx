import { useRouter } from "next/router";
import { Formik, Form, Field } from "formik";
import Footer from "./components/Footer";
import { useSelector } from "react-redux";
import { RootState } from "./redux/store";
import { TiShoppingCart } from "react-icons/ti";
function SignUp() {
  const router = useRouter();
  const { cartItems } = useSelector((state: RootState) => state.cart);
  const totalItems = cartItems.length;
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
      <div className="min-h-screen bg-gray-100 flex justify-center items-center px-4">
        <div className="bg-white p-8 md:p-10 rounded-2xl shadow-xl w-full max-w-md border-2 border-red-200">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-red-800 mb-6">  Sign Up </h2>
          <Formik initialValues={{ name: "", email: "", password: "" }} onSubmit={(values) => { console.log("Signup Values:", values); }}>
            {() => (
              <Form className="space-y-5">
                <div>
                  <label className="text-sm text-gray-700 font-semibold">Name</label>
                  <Field type="text" name="name" placeholder="Full Name" className="w-full mt-2 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 outline-none transition"/>
                </div>
                <div>
                  <label className="text-sm text-gray-700 font-semibold">Email</label>
                  <Field type="email" name="email" placeholder="Email" className="w-full mt-2 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 outline-none transition"/>
                </div>
                <div>
                  <label className="text-sm text-gray-700 font-semibold">Password</label>
                  <Field type="password" name="password" placeholder="Password" className="w-full mt-2 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 outline-none transition"/>
                </div>
                <button type="submit" className="w-full py-3 bg-red-800 text-white rounded-xl text-lg font-semibold hover:bg-red-700 transition">
                  Sign Up </button>
              </Form>
            )}
          </Formik>
          <p className="text-center mt-4 text-sm text-gray-600">
            Already have an account?{" "}
            <span onClick={() => router.push("/login")} className="text-red-800 cursor-pointer font-semibold hover:underline" >
              Login </span>
          </p>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default SignUp 
