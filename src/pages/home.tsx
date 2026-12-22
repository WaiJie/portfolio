import HeroSection from '../sections/hero-section';
import ProjectsSection from '../sections/projects-section';
import AboutMeComprehensiveSection from '../sections/about-me-comprehensive-section';
import ContactSection from '../sections/contact-section';

export default function Home() {
  return (
    <div className="relative z-10">
      <HeroSection />
      <ProjectsSection />
      <AboutMeComprehensiveSection />
      <ContactSection />
    </div>
  );
}
