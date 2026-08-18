import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BrandStory from "@/components/BrandStory";
import SignatureMenu from "@/components/SignatureMenu";
import SpecialOffer from "@/components/SpecialOffer";
import WhyUs from "@/components/WhyUs";
import FoodGallery from "@/components/FoodGallery";
import GoogleReviews from "@/components/GoogleReviews";
import VisitUs from "@/components/VisitUs";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <BrandStory />
        <SignatureMenu />
        <SpecialOffer />
        <WhyUs />
        <FoodGallery />
        <GoogleReviews />
        <VisitUs />
        <FinalCTA />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
