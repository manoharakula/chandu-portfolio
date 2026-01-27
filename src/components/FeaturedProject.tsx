import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useState } from 'react';
import { Play } from 'lucide-react';

const projectImages = [
  '/images/ybtb-screenshot-1.png',
  '/images/ybtb-screenshot-2.png',
  '/images/ybtb-screenshot-3.png',
  '/images/ybtb-screenshot-4.png',
  '/images/ybtb-screenshot-5.png',
  '/images/ybtb-screenshot-6.png',
];

// Google Drive embed links (Replace these with your actual Drive embed URLs)
// Example: https://drive.google.com/file/d/VIDEO_ID/preview
const projectVideos = [
  {
    id: 1,
    title: 'AI KALA',
    thumbnail: '/images/ybtb-screenshot-4.png',
    videoUrl: 'https://drive.google.com/file/d/1X5xDvZFuCBOJW-8cHpwuTGFsMKo04FTB/preview',
    type: 'drive'
  },
  {
    id: 2,
    title: 'AI WORLD BUILDING',
    thumbnail: '/images/ybtb-screenshot-5.png',
    videoUrl: 'https://drive.google.com/file/d/1KaH60B6I7TF0j6VFNO5DSLOZCDl53tYN/preview',
    type: 'drive'
  },
];

export function FeaturedProject() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();
  const [currentImage, setCurrentImage] = useState(0);
  const [activeVideo, setActiveVideo] = useState<number | null>(null);

  return (
    <section ref={ref} id="work" className="section-padding bg-section-gradient">
      <div className="max-w-7xl mx-auto">
        <div
          className={`mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
        >
          <p className="text-subhead text-primary mb-4">Featured Project</p>
          <h2 className="text-headline">YBTB</h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text Content */}
          <div
            className={`space-y-8 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
          >
            <div className="space-y-6">
              <div>
                <h3 className="text-sm uppercase tracking-widest text-muted-foreground mb-2">
                  Genre
                </h3>
                <p className="text-muted-foreground italic leading-relaxed">
                  “This is a Mythic Psychological Thriller set in a realistic rural world blending arthouse depth with mass emotional payoff. It’s rooted in folklore but speaks universally about fate, choice, and survival.”
                </p>
              </div>

              <div className="py-2">
                <p className="text-xl font-display text-primary tracking-wide">“Yad Bhavam Tad Bhavati”</p>
              </div>

              <div>
                <h3 className="text-sm uppercase tracking-widest text-muted-foreground mb-3">
                  Logline
                </h3>
                <div className="text-lg md:text-xl font-medium space-y-2 leading-tight">
                  <p className="uppercase">A MUTE THIEF IS CAST OUT OF HIS VILLAGE.</p>
                  <p className="uppercase">WHEN A KILLER BORN FROM THE VILLAGE’S OWN MISTAKES RETURNS, THE THIEF COMES BACK AND SAVES IT BY</p>
                  <p className="uppercase text-primary">THINKING LIKE THE KILLER.</p>
                </div>
              </div>

              <blockquote className="border-l-2 border-primary pl-4 italic text-muted-foreground my-4">
                “Every coin has two sides — Destruction on one side, protection on other side. But choice decides where it lands.”
              </blockquote>

              <div className="grid grid-cols-2 gap-4 pt-2 border-t border-border/50">
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-muted-foreground mb-1">Duration</h4>
                  <p className="text-sm font-medium">145 Minutes</p>
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-muted-foreground mb-1">Languages</h4>
                  <p className="text-sm font-medium">Telugu | Hindi | Tamil | Kannada | Malayalam</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-sm uppercase tracking-widest text-muted-foreground mb-3">
                Core Theme
              </h3>
              <div className="flex flex-wrap gap-3">
                {['Identity', 'Transformation', 'Morality', 'Consequence'].map((theme) => (
                  <span
                    key={theme}
                    className="px-4 py-2 border border-border text-sm text-muted-foreground"
                  >
                    {theme}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm uppercase tracking-widest text-muted-foreground mb-3">
                Unique Approach
              </h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <span className="text-primary">—</span>
                  Visual storytelling over dialogue-heavy exposition
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary">—</span>
                  AI-assisted pre-visualization for world-building
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary">—</span>
                  Mythic undertones within grounded realism
                </li>
              </ul>
            </div>
          </div>

          {/* Image Carousel */}
          <div
            className={`transition-all duration-700 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              {projectImages.map((img, index) => (
                <img
                  key={img}
                  src={img}
                  alt={`YBTB project visual ${index + 1}`}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${currentImage === index ? 'opacity-100' : 'opacity-0'
                    }`}
                />
              ))}

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
            </div>

            {/* Image Navigation */}
            <div className="flex justify-center gap-3 mt-6">
              {projectImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImage(index)}
                  className={`w-12 h-1 transition-all duration-300 ${currentImage === index ? 'bg-primary' : 'bg-border hover:bg-muted-foreground'
                    }`}
                  aria-label={`View image ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Video Section */}
        <div
          className={`mt-20 transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
        >
          <h3 className="text-sm uppercase tracking-widest text-muted-foreground mb-8 text-center">
            Project Videos
          </h3>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {projectVideos.map((video, index) => (
              <button
                key={video.id}
                onClick={() => setActiveVideo(video.id)}
                className={`group relative aspect-video overflow-hidden bg-card transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                  }`}
                style={{ transitionDelay: `${600 + index * 100}ms` }}
              >
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-background/40 transition-opacity duration-300 group-hover:bg-background/60" />

                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                    <Play className="w-6 h-6 text-primary-foreground ml-1" />
                  </div>
                </div>

                {/* Title */}
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background/90 to-transparent">
                  <p className="text-sm font-medium text-foreground">{video.title}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Video Modal */}
        {activeVideo && (
          <div
            className="fixed inset-0 z-50 bg-background/95 flex items-center justify-center p-6"
            onClick={() => setActiveVideo(null)}
          >
            <div className="relative w-full max-w-4xl aspect-video bg-card">
              <button
                onClick={() => setActiveVideo(null)}
                className="absolute -top-12 right-0 text-muted-foreground hover:text-foreground transition-colors"
              >
                Close
              </button>
              {/* iframe Player for Google Drive / External links */}
              <div className="w-full h-full bg-black rounded-lg overflow-hidden">
                {(() => {
                  const vid = projectVideos.find(v => v.id === activeVideo);
                  if (!vid?.videoUrl) {
                    return <div className="w-full h-full flex items-center justify-center text-muted-foreground">No video link provided</div>;
                  }
                  return (
                    <iframe
                      src={vid.videoUrl}
                      className="w-full h-full"
                      allow="autoplay; encrypted-media; fullscreen"
                      allowFullScreen
                    />
                  );
                })()}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
