import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import ApiPreview from "@/components/ApiPreview";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

const Landing = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <ApiPreview />
      <CTA />
      <Footer />
    </div>
  );
};

export default Landing;
