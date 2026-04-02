import Hero from "@/components/hero";
import Problem from "@/components/problem";
import RoiCalculator from "@/components/roi-calculator";
import HowItWorks from "@/components/how-it-works";
import Features from "@/components/features";
import Pricing from "@/components/pricing";
import Faq from "@/components/faq";
import WaitlistForm from "@/components/waitlist-form";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <Problem />
      <RoiCalculator />
      <HowItWorks />
      <Features />
      <Pricing />
      <Faq />
      <WaitlistForm />
      <Footer />
    </main>
  );
}
