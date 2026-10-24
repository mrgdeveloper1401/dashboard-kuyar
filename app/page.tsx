// app/page.tsx
import { Hero } from "@/app/components/sections/hero";
import { StatsBar } from "@/app/components/sections/stats-bar";
import { Features } from "@/app/components/sections/features";
import { HowItWorks } from "@/app/components/sections/how-it-works";
import { Testimonials } from "@/app/components/sections/testimonials";
import { FinalCta } from "@/app/components/sections/final-cta";
import SiteHeader from "./components/sections/site-header";
import { SiteFooter } from "./components/sections/site-footer";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <StatsBar />
        <Features />
        <HowItWorks />
        <Testimonials />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}