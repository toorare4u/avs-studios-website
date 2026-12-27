import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { SelectedWork } from "@/components/SelectedWork";
import { Services } from "@/components/Services";
import { About } from "@/components/About";
import { Founders } from "@/components/Founders";
import { Testimonials } from "@/components/Testimonials";
import { InstagramFeed } from "@/components/InstagramFeed";
import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <SelectedWork />
        <Services />
        <About />
        <Founders />
        <Testimonials />
        <InstagramFeed />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
