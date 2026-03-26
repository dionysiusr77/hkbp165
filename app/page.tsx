import About from "@/components/About";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Registration from "@/components/Registration";
import News from "@/components/News";
import Schedule from "@/components/Schedule";
import Tickets from "@/components/Tickets";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Schedule />
      <Registration />
      <News />
      <Tickets />
      <Footer />
    </main>
  );
}
