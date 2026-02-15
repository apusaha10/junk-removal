import Header from "./components/Header";
import Hero from "./components/Hero";
import SameDayBanner from "./components/SameDayBanner";
import Services from "./components/Services";
import PriceEstimator from "./components/PriceEstimator";
import GalleryShowcase from "./components/GalleryShowcase";
// import GallerySection from "./components/GallerySection";
import Reviews from "./components/Reviews";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <SameDayBanner />
      <Services />
      <PriceEstimator />
      <GalleryShowcase />
      {/* <GallerySection /> */}
      <Reviews />
      <Footer />
    </div>
  );
}
