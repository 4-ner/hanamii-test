import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import Capabilities from "@/components/Capabilities";
import Products from "@/components/Products";
import Works from "@/components/Works";
import Studio from "@/components/Studio";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main-content">
        <Hero />
        <Manifesto />
        <Capabilities />
        <Products />
        <Works />
        <Studio />
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}
