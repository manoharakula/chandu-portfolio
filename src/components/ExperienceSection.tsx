import { useScrollReveal } from '@/hooks/useScrollReveal';

const experiences = [
  {
    role: 'Assistant Director',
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

export function ExperienceSection() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <section ref={ref} id="experience" className="section-padding">
      <div className="max-w-4xl mx-auto">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <p className="text-subhead text-primary mb-4">Background</p>
          <h2 className="text-headline">Experience</h2>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" />

          {/* Timeline Items */}
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`relative pl-8 md:pl-0 transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div
                  className={`md:w-1/2 ${
                    index % 2 === 0 ? 'md:pr-12' : 'md:ml-auto md:pl-12'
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
      </div>
    </section>
  );
}
