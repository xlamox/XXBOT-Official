import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Process from "./components/Process";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-lg focus:bg-turq focus:px-4 focus:py-2 focus:font-semibold focus:text-plum"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Features />
        <Process />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
