import { useScrollReveal } from '@/hooks/useScrollReveal';



export function AILabSection() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <section ref={ref} id="ai-lab" className="section-padding bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div
            className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
          >
            <p className="text-subhead text-primary mb-4">Key Differentiator</p>
            <h2 className="text-headline mb-8">Building the Future of Video</h2>

            <p className="text-body-large text-muted-foreground mb-8">
              As a <strong className="text-foreground">Film Consultant</strong>, I played a pivotal role in the development of <strong className="text-foreground">Karta Studios</strong>, integrating industry-level cinematic concepts directly into their AI infrastructure.
            </p>

            <div className="mb-8">
              <h3 className="text-xl font-display text-foreground mb-4">Backed by a Powerhouse Team</h3>
              <p className="text-muted-foreground mb-4">
                My work is supported by a dual-force ecosystem that bridges technology and art:
              </p>

              <ul className="space-y-4 text-muted-foreground">
                <li className="flex items-start gap-4">
                  <div className="w-1 h-1 bg-primary rounded-full mt-2.5 shrink-0" />
                  <div>
                    <span className="text-foreground font-medium">Karta Studios (US):</span> A venture-backed team of AI researchers and engineers re-imagining video generation.
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-1 h-1 bg-primary rounded-full mt-2.5 shrink-0" />
                  <div>
                    <span className="text-foreground font-medium">Creative Collective (Hyderabad):</span> Multi-talented young team aspiring to show their footprints in the film industry.
                  </div>
                </li>
              </ul>
            </div>

            <blockquote className="border-l-4 border-primary pl-4 py-2 italic text-muted-foreground mb-8 text-sm">
              "We are unifying AI, professional editing, and collaboration into one revolutionary ecosystem."
            </blockquote>

            <p className="text-body text-foreground">
              Experience the future at <a href="https://kartastudio.com/" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/80 transition-colors font-medium">Karta Studios</a>.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Karta Image */}
            <div
              className={`rounded-xl overflow-hidden border border-white/10 shadow-2xl transition-all duration-700 delay-200 h-full ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
            >
              <img
                src="/images/Karta.png"
                alt="Karta Studios"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>

            {/* Karta Editor UI Mockup */}
            <div
              className={`relative rounded-xl overflow-hidden border border-white/10 bg-[#0A0A0A] shadow-2xl transition-all duration-700 delay-300 h-full ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
            >
              {/* Top Bar */}
              <div className="h-8 border-b border-white/5 bg-black/40 flex items-center px-3 justify-between">
                <div className="flex gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-red-500/20" />
                  <div className="w-2 h-2 rounded-full bg-yellow-500/20" />
                  <div className="w-2 h-2 rounded-full bg-green-500/20" />
                </div>
                <div className="text-[10px] font-mono text-muted-foreground">Karta Pro</div>
              </div>

              {/* Main Workspace */}
              <div className="p-2 grid grid-cols-12 gap-2 h-[200px]">
                {/* Left Panel: Assets - Hidden in small view */}
                <div className="hidden lg:block col-span-3 bg-white/5 rounded p-2">
                  <div className="space-y-1">
                    {[1, 2].map((i) => (
                      <div key={i} className="aspect-video bg-black/40 rounded border border-white/5" />
                    ))}
                  </div>
                </div>

                {/* Center Panel: Preview */}
                <div className="col-span-12 lg:col-span-6 flex flex-col gap-2">
                  <div className="flex-1 bg-black rounded border border-white/10 relative overflow-hidden group">
                    <img
                      src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=400&q=80"
                      alt="Preview"
                      className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity"
                    />
                    {/* Playhead Overlay */}
                    <div className="absolute inset-x-0 bottom-4 h-0.5 bg-white/20">
                      <div className="absolute left-1/2 top-1/2 -translate-y-1/2 w-2 h-2 bg-primary rounded-full shadow-glow" />
                    </div>
                  </div>
                </div>

                {/* Right Panel: AI Controls */}
                <div className="hidden lg:block col-span-3 bg-white/5 rounded p-2 border border-primary/20">
                  <div className="flex items-center gap-1 mb-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
                    <div className="text-[8px] uppercase tracking-wider text-primary">AI</div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-0.5 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full w-3/4 bg-primary rounded-full" />
                    </div>
                    <div className="h-6 bg-black/40 rounded border border-white/5 text-[8px] flex items-center px-1 text-white/50">Processing...</div>
                  </div>
                </div>

                {/* Bottom Panel: Timeline */}
                <div className="col-span-12 h-12 bg-white/5 rounded border border-white/10 p-1 overflow-hidden relative">
                  <div className="space-y-0.5 mt-2">
                    <div className="h-3 bg-blue-500/20 rounded w-[80%] ml-2" />
                    <div className="h-3 bg-purple-500/20 rounded w-[60%] ml-8" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
