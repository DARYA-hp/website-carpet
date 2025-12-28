import HomeHeader from "@/pages/components/HomeHeader";
import Popular from "@/pages/components/Popular";
import AllPro from "@/pages/components/AllPro";
import Comments from "@/pages/components/Comments";
import Subscribe from "@/pages/components/Subscribe";
import Latest from "@/pages/components/Latest";
import Footer from "@/pages/components/Footer";

function HomePage() {
  return (
    <>
      <HomeHeader />
      <Popular />
      <AllPro />
      <Latest />
      <Comments />
      <Subscribe />
      <Footer />
    </>
  )
}
export default HomePage
