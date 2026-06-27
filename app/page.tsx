import { Header } from "@/app/sections/Header";
import { Hero } from "@/app/sections/Hero";
import { ProofBand } from "@/app/sections/ProofBand";
import { ServicesPillar } from "@/app/sections/ServicesPillar";
import { ProductsPillar } from "@/app/sections/ProductsPillar";
import { Outcomes } from "@/app/sections/Outcomes";
import { Industries } from "@/app/sections/Industries";
import { Conversion } from "@/app/sections/Conversion";
import { Footer } from "@/app/sections/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ProofBand />
        <ServicesPillar />
        <ProductsPillar />
        <Outcomes />
        <Industries />
        <Conversion />
      </main>
      <Footer />
    </>
  );
}
