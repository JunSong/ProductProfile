import { About } from "@/components/about";
import { Capabilities } from "@/components/capabilities";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Method } from "@/components/method";
import { SelectedWork } from "@/components/selected-work";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <SelectedWork />
        <Method />
        <Capabilities />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
