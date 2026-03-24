import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import WhyChooseMe from "@/components/WhyChooseMe";
import PracticeAreas from "@/components/PracticeAreas";
import ExperienceSection from "@/components/ExperienceSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CaseStudies from "@/components/CaseStudies";
import BlogSection from "@/components/BlogSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <HeroSection />
    <AboutSection />
    <WhyChooseMe />
    <PracticeAreas />
    <ExperienceSection />
    <TestimonialsSection />
    <CaseStudies />
    <BlogSection />
    <ContactSection />
    <Footer />
  </div>
);

export default Index;
