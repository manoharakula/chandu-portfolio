import { useScrollReveal } from '@/hooks/useScrollReveal';

export function IdentitySection() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <section ref={ref} className="section-padding" id="vision">
      <div className="max-w-4xl mx-auto text-center">
        <div className="section-divider mb-12" />
        
        <blockquote
          className={`text-headline leading-relaxed text-foreground/90 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          I create character-driven cinema focused on transformation, morality, and consequence — through visual storytelling rather than exposition.
        </blockquote>

        <div
          className={`mt-12 transition-all duration-700 delay-300 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <p className="text-sm uppercase tracking-widest text-primary">
            Psychological Realism & AI-Assisted Filmmaking
          </p>
        </div>
      </div>
    </section>
  );
}
