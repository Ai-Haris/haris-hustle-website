import Navbar from "@/components/nav/Navbar";
import Hero from "@/components/hero/Hero";
import TrustStrip from "@/components/sections/TrustStrip";
import WhatIBuild from "@/components/sections/WhatIBuild";
import SelectedWork from "@/components/sections/SelectedWork";
import TheStack from "@/components/sections/TheStack";
import Numbers from "@/components/sections/Numbers";
import Process from "@/components/sections/Process";
import WhoIWorkWith from "@/components/sections/WhoIWorkWith";
import FinalCTA from "@/components/sections/FinalCTA";
import ContactForm from "@/components/sections/ContactForm";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <TrustStrip />
      <WhatIBuild />
      <SelectedWork />
      <TheStack />
      <Numbers />
      <Process />
      <WhoIWorkWith />
      <FinalCTA />
      <ContactForm />
      <Footer />
    </main>
  );
}
