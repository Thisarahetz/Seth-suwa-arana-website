import { About } from "@/components/About";
import { Breathe } from "@/components/Breathe";
import { CallButton } from "@/components/CallButton";
import { Conditions } from "@/components/Conditions";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { HerbGallery } from "@/components/HerbGallery";
import { Heritage } from "@/components/Heritage";
import { Knowledge } from "@/components/Knowledge";
import { Marquee } from "@/components/Marquee";
import { Treatments } from "@/components/Treatments";
import { Visit } from "@/components/Visit";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Heritage />
        <Conditions />
        <Treatments />
        <HerbGallery />
        <Breathe />
        <Knowledge />
        <Visit />
      </main>
      <Footer />
      <CallButton />
    </>
  );
}
