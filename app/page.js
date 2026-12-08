import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Products from "@/components/Products";
import Gallery from "@/components/Gallery";
import Custom from "@/components/Custom";
import About from "@/components/About";
import Process from "@/components/Process";
import Promise from "@/components/Promise";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Products />
        <Gallery />
        <Custom />
        <About />
        <Process />
        <Promise />
        <Contact />
      </main>
      <Footer />
      <ScrollReveal />
    </>
  );
}
