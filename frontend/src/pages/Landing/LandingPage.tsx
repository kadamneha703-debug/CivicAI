import Navbar from "../../components/landing/Navbar";
import Hero from "../../components/landing/Hero";
import Problem from "../../components/landing/Problem";
import Workflow from "../../components/landing/Workflow";
import Features from "../../components/landing/Features";
import CTA from "../../components/landing/CTA";
import Footer from "../../components/landing/Footer";

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <Hero />
      <Problem />
      <Workflow />
      <Features />
      <CTA />
      <Footer />
    </>
  );
}