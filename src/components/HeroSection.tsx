import { useScrollReveal } from '@/hooks/useScrollReveal';

export function HeroSection() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with 20% opacity */}
      {/* Background Image with 20% opacity */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {/* Dynamic Background Media */}
        {(() => {
          const bgSource = "/images/veo-studio-creation-4.0s copy.gif";
          const isVideo = bgSource.endsWith('.mp4') || bgSource.endsWith('.mov') || bgSource.endsWith('.webm');

          if (isVideo) {
            return (
              <video
                src={bgSource}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover opacity-30 scale-105"
              />
            );
          }

          return (
            <img
              src={bgSource}
              alt="Cinematic Background"
              className="w-full h-full object-cover opacity-30 scale-105"
            />
          );
        })()}

        {/* Cinematic Overlays */}
        <div className="absolute inset-0 bg-background/40 mix-blend-overlay" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/60" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl">
        {/* Subtitle */}
        <p
          className={`text-subhead text-muted-foreground mb-6 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
        >
          Writer – Director
        </p>

        {/* Name */}
        <h1
          className={`text-display mb-8 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
        >
          Chandu Goud
        </h1>

        {/* Tagline */}
        <p
          className={`text-body-large text-muted-foreground max-w-2xl mx-auto mb-12 transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
        >
          Grounded psychological storytelling with mythic undertones
        </p>

        {/* CTAs */}
        <div
          className={`flex flex-col sm:flex-row gap-4 justify-center transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
        >
          <a href="#work" className="btn-primary">
            View Project
          </a>
          <a href="#contact" className="btn-outline">
            Collaborate
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2">
        <div className="w-px h-16 bg-gradient-to-b from-transparent via-primary/50 to-transparent animate-pulse" />
      </div>
    </section>
  );
}
