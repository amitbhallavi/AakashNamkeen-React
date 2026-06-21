import Navbar from "../components/Navbar";
import HeroBanner from "../components/HeroBanner";
import Collection from "../components/Collection";
import ProductSection from "../components/ProductSection";
import AakashSince from "../components/AakashSince";
import Instagram from "../components/Instagram";
import Footer from "../components/Footer";
import { sevProducts, dietProducts, sweetsProducts } from "../data/aakashData";

export default function AakashHome() {
  return (
    <div className="bg-white">
      <Navbar />
      <HeroBanner />
      <Collection />
      <ProductSection title='Delicious Sev Namkeen 😋' products={sevProducts} />
      <ProductSection title="For Diet Lovers" products={dietProducts} />
      <ProductSection title='Kuch "Meetha" ho jaye' products={sweetsProducts} />
      <AakashSince />
      <Instagram />
      <Footer />
    </div>
  );
}
