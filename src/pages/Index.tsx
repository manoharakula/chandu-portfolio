import { Navigation } from '@/components/Navigation';
import { HeroSection } from '@/components/HeroSection';
import { IdentitySection } from '@/components/IdentitySection';
import { FeaturedProject } from '@/components/FeaturedProject';
import { VisualGallery } from '@/components/VisualGallery';
import { AILabSection } from '@/components/AILabSection';
import { ExperienceSection } from '@/components/ExperienceSection';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';

const Index = () => {
  return (
    <div className="film-grain">
      <Navigation />
      <main>
        <HeroSection />
        <IdentitySection />
        <FeaturedProject />
        <VisualGallery />
        <AILabSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
