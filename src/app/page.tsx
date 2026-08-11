import Loader from "@/components/layout/Loader";
import SiteMarks from "@/components/layout/SiteMarks";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Work from "@/components/sections/Work";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Loader />
      <SiteMarks />
      <main id="main">
        <Hero />
        <About />
        <Work />
        <Contact />
      </main>
    </>
  );
}
