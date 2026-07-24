import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import {
  Hero,
  TrustedBy,
  Features,
  HowItWorks,
  Metrics,
  Testimonials,
  CTA,
} from "@/components/landing";

export default function RootPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <TrustedBy />
        <Features />
        <HowItWorks />
        <Metrics />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
