import { useScrollReveal } from '@/hooks/useScrollReveal';
import { Phone, Mail, Instagram, MessageCircle } from 'lucide-react';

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

          <div className="flex flex-col items-center gap-8 mb-16">
            <a href="mailto:chandugoudarts@gmail.com" className="btn-primary">
              Get in Touch
            </a>

            <div className="flex flex-wrap items-center justify-center gap-6">
              {/* Phone */}
              <a
                href="tel:+919908694652"
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                title="Call"
              >
                <div className="p-3 rounded-full bg-background border border-border group-hover:border-primary transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <span className="hidden md:inline text-sm">+91 99086 94652</span>
              </a>

              {/* Gmail */}
              <a
                href="mailto:chandugoudarts@gmail.com"
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                title="Email"
              >
                <div className="p-3 rounded-full bg-background border border-border group-hover:border-primary transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/919908694652"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                title="WhatsApp"
              >
                <div className="p-3 rounded-full bg-background border border-border group-hover:border-primary transition-colors">
                  <MessageCircle className="w-5 h-5" />
                </div>
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/u_rs_chandu_goud?igsh=MTd6ejJhaGoza2MxZA=="
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                title="Instagram"
              >
                <div className="p-3 rounded-full bg-background border border-border group-hover:border-primary transition-colors">
                  <Instagram className="w-5 h-5" />
                </div>
              </a>
            </div>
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
