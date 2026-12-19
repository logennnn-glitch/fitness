import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { PillarStrip } from "@/components/PillarStrip";
import { Community } from "@/components/Community";
import { Workouts } from "@/components/Workouts";
import { Marquee } from "@/components/Marquee";
import { Pricing } from "@/components/Pricing";
import { Testimonials } from "@/components/Testimonials";
import { FAQSection } from "@/components/FAQSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <main>
        <Hero />
        <PillarStrip />
        <Community />
        <Workouts />
        <Marquee />
        <Pricing />
        <Testimonials />
        <FAQSection />
      </main>
      <Footer />
    </>
  );
}
