import { ContactFooter } from "@/components/ContactFooter";
import { Hero } from "@/components/Hero";
import { MobileActionBar } from "@/components/MobileActionBar";
import { MotionProvider } from "@/components/Motion";
import { Navbar } from "@/components/Navbar";
import { Reviews } from "@/components/Reviews";
import { Services } from "@/components/Services";
import { WhyChooseUs } from "@/components/WhyChooseUs";

export default function Home() {
  return (
    <MotionProvider>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Reviews />
        <WhyChooseUs />
        <ContactFooter />
      </main>
      <MobileActionBar />
    </MotionProvider>
  );
}
