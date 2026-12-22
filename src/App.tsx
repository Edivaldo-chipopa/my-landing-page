import { Faq } from "./components/Faq";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Pricing } from "./components/Pricing";
import { WhyUs } from "./components/WhyUs";
import { Work } from "./components/Work";

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="fixed top-3 left-3 z-[60] -translate-y-20 rounded-button bg-ink px-5 py-3 font-bold text-white focus:translate-y-0"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <WhyUs />
        <Work />
        <Pricing />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
