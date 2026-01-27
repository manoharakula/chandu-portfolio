import { useScrollReveal } from '@/hooks/useScrollReveal';

export function ContactSection() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <section ref={ref} id="contact" className="section-padding bg-card">
      <div className="max-w-3xl mx-auto text-center">
        <div
          className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
        >
          <div className="section-divider mb-12" />

          <p className="text-subhead text-primary mb-6">Collaboration & Financing Alignment</p>

          <h2 className="text-headline mb-8">
            Open to production partnerships, co-production, and development financing
          </h2>

          <p className="text-body-large text-muted-foreground mb-8">
            I’m open to production partnerships, co-production, and development financing with producers, production houses, studios, OTT teams, and institutional funding bodies aligned with story-driven cinema.
          </p>

          <p className="text-body-large text-muted-foreground mb-12">
            My work is designed with clear narrative intent, visual grammar, and practical production planning — balancing creative depth with funding viability. If you’re exploring meaningful cinema with defined execution pathways, I’d be glad to connect.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <a href="mailto:contact@chanduakula.com" className="btn-primary">
              Get in Touch
            </a>
          </div>

          <div className="pt-12 border-t border-border">
            <p className="text-sm text-muted-foreground mb-4">Based in</p>
            <p className="font-display text-lg">Hyderabad, India</p>
          </div>
        </div>
      </div>
    </section>
  );
}
