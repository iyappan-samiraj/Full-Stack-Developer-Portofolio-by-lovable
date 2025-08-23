import Navigation from "@/components/Navigation";
import EnhancedHeroSection from "@/components/EnhancedHeroSection";
import AboutSection from "@/components/AboutSection";
import TimelineSection from "@/components/TimelineSection";
import EnhancedSkillsSection from "@/components/EnhancedSkillsSection";
import EnhancedProjectsSection from "@/components/EnhancedProjectsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <EnhancedHeroSection />
        <AboutSection />
        <TimelineSection />
        <EnhancedSkillsSection />
        <EnhancedProjectsSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
