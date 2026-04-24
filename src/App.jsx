import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Events from "./components/Events";
import Features from "./components/Features";
import WhyChoose from "./components/WhyChoose";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="font-sans bg-gray-50 overflow-x-hidden">
      <Navbar />
      <Hero />
      <Events />
      <Features />
      <WhyChoose />
      <Footer />
    </div>
  );
}