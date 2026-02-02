import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useState } from 'react';
import { Play } from 'lucide-react';

const experiences = [
  {
    role: 'Assistant Script Writer',
    project: 'Hari Hara Veera Mallu',
    description: 'Period action drama',
  },
  {
    role: 'Assistant Director',
    project: 'Rules Ranjann',
    description: 'Contemporary narrative',
  },
  {
    role: 'Script Development',
    project: 'Feature Film',
    description: 'Original screenplay',
  },
  {
    role: 'Creative Consultant',
    project: 'KartaStudio',
    description: 'AI-driven filmmaking workflows',
  },
];

const setPhotos = [
  '/images/set-photo_1.jpeg',
  '/images/set-photo_2.jpg',
  '/images/set-photo_3.jpeg',
];

export function ExperienceSection() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();
  const [activeVideo, setActiveVideo] = useState<boolean>(false);

  return (
    <section ref={ref} id="experience" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <div
          className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
        >
          <p className="text-subhead text-primary mb-4">Background</p>
          <h2 className="text-headline">Experience</h2>
        </div>

        <div className="relative mb-24">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" />

          {/* Timeline Items */}
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`relative pl-8 md:pl-0 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                  }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div
                  className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:ml-auto md:pl-12'
                    }`}
                >
                  {/* Timeline Dot */}
                  <div
                    className={`absolute left-0 md:left-1/2 w-3 h-3 bg-primary rounded-full -translate-x-1/2 mt-2`}
                  />

                  <div className="bg-card p-6 border border-border">
                    <p className="text-sm uppercase tracking-widest text-primary mb-2">
                      {exp.role}
                    </p>
                    <h3 className="font-display text-xl mb-2">{exp.project}</h3>
                    <p className="text-muted-foreground text-sm">{exp.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Real-time Experience & Short Film Section */}
        <div className={`grid md:grid-cols-2 gap-12 items-start transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>

          {/* Left Check: On Set Photos */}
          <div>
            <h3 className="text-sm uppercase tracking-widest text-muted-foreground mb-6 text-center md:text-left">
              On Set Experience
            </h3>

            {/* Horizontal Scroll Gallery */}
            <div className="flex gap-4 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-hide">
              {setPhotos.map((photo, index) => (
                <div key={index} className="relative snap-center shrink-0 w-[85%] md:w-[80%] aspect-[4/3] rounded-xl overflow-hidden group shadow-lg">
                  <img
                    src={photo}
                    alt={`Set Photo ${index + 1}`}
                    className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-2 text-center md:text-left italic">
              Swipe to view set gallery
            </p>
          </div>

          {/* Right Column: Short Film */}
          <div>
            <h3 className="text-sm uppercase tracking-widest text-muted-foreground mb-6 text-center md:text-left">
              Directed Short Film
            </h3>
            <button
              onClick={() => setActiveVideo(true)}
              className="group relative w-full aspect-video rounded-xl overflow-hidden bg-card shadow-2xl transition-all duration-300 hover:scale-[1.02]"
            >
              <img
                src="/images/No_Smoking_shortfilm.png"
                alt="No Smoking Short Film"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                  <Play className="w-6 h-6 text-primary-foreground ml-1" />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent text-left">
                <h4 className="text-white font-medium">No Smoking</h4>
                <p className="text-white/70 text-xs">Short Film • Awareness Campaign</p>
              </div>
            </button>
          </div>

        </div>

        {/* Video Viewer Modal */}
        {activeVideo && (
          <div
            className="fixed inset-0 z-50 bg-background/95 flex items-center justify-center p-6"
            onClick={() => setActiveVideo(false)}
          >
            <div className="relative w-full max-w-4xl aspect-video bg-card rounded-lg overflow-hidden shadow-2xl">
              <button
                onClick={() => setActiveVideo(false)}
                className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-black/70 rounded-full text-white transition-colors"
              >
                ✕
              </button>
              <iframe
                src="https://drive.google.com/file/d/1WMCwYglc4XkhMrqPNZuSBiv2rymJe_n9/preview"
                className="w-full h-full"
                allow="autoplay; encrypted-media; fullscreen"
                allowFullScreen
              />
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
