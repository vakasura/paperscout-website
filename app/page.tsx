export const revalidate = 3600;

import Nav from "./components/nav";
import Hero from "./components/hero";
import Mockup from "./components/mockup";
import Problem from "./components/problem";
import Steps from "./components/steps";
import Features from "./components/features";
import Setup from "./components/setup";
import CTA from "./components/cta";
import Footer from "./components/footer";

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <Mockup />
      <Problem />
      <Steps />
      <Features />
      <Setup />
      <CTA />
      <Footer />
    </>
  );
}
