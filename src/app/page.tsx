import { Hero } from "@/components/sections/hero";
import { IntroVideo } from "@/components/sections/intro-video";
import { About } from "@/components/sections/about";
import { Skills } from "@/components/sections/skills";
import { FeaturedWork } from "@/components/sections/featured-work";
import { Services } from "@/components/sections/services";
import { Experience } from "@/components/sections/experience";
import { Contact } from "@/components/sections/contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <IntroVideo />
      <About />
      <Skills />
      <FeaturedWork />
      <Services />
      <Experience />
      <Contact />
    </>
  );
}
