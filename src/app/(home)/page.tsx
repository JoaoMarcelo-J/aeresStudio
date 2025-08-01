import { Header } from "@/components/sections/header";
import { Hero } from "@/components/sections/hero";
import PortfolioSection from "@/components/sections/porfolio";
import ServicesSection from "@/components/sections/services";
import ContactSection from "@/components/sections/contact";
import Footer from "@/components/sections/footer";

export default function Home() {
  return (
    <div className="relative">
        <Header />
        <main className="relative">
          <section id="home">
            <Hero />
          </section>
          <section id="servicos">
            <ServicesSection />
          </section>
          <section id="portfolio">
            <PortfolioSection />
          </section>
          <section id="contato">
            <ContactSection />
          </section>
        </main>
        <Footer />
    </div>
  );
}


