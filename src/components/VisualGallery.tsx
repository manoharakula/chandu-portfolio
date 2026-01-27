import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useState } from 'react';
import { FileText, X, Eye } from 'lucide-react';

// Google Drive embed links (Replace these with your actual Drive embed URLs)
// Example: https://drive.google.com/file/d/FILE_ID/preview
const documents = [
  {
    title: 'Pitch Deck',
    driveUrl: '', // TODO: Add Google Drive Link
    description: 'Complete project vision, market strategy, and narrative overview.',
    thumbnail: '/images/ybtb-poster.jpg'
  },
  {
    title: 'Look Book',
    driveUrl: '', // TODO: Add Google Drive Link
    description: 'Visual references, color palettes, and typographic tone.',
    thumbnail: '/images/ybtb-screenshot-1.png'
  },
  {
    title: 'Final Script',
    driveUrl: '', // TODO: Add Google Drive Link
    description: 'The complete screenplay detailing dialogue and action.',
    thumbnail: '/images/ybtb-screenshot-3.png'
  },
  {
    title: 'CCU Blue Print',
    driveUrl: '', // TODO: Add Google Drive Link
    description: 'Architectural breakdown of the Cinematic Universe.',
    thumbnail: '/images/ybtb-screenshot-6.png'
  },
];

export function VisualGallery() {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();
  const [activeDoc, setActiveDoc] = useState<string | null>(null);

  return (
    <section ref={ref} className="section-padding bg-background/50">
      <div className="max-w-7xl mx-auto">
        <div
          className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
        >
          <p className="text-subhead text-primary mb-4">Deep Dive</p>
          <h2 className="text-headline">Pitch & World Building</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto px-4">
          {documents.map((doc, index) => (
            <button
              key={index}
              onClick={() => setActiveDoc(doc.driveUrl)}
              className={`group relative h-80 rounded-xl overflow-hidden text-left transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                <img
                  src={doc.thumbnail}
                  alt={doc.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent opacity-90 group-hover:opacity-80 transition-opacity duration-500" />
              </div>

              {/* Content */}
              <div className="relative z-10 h-full flex flex-col justify-end p-8">
                <FileText className="w-8 h-8 text-primary mb-4 opacity-0 -translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500" />

                <h3 className="text-3xl font-display mb-2 text-white group-hover:text-primary transition-colors">
                  {doc.title}
                </h3>

                <p className="text-gray-300 text-sm leading-relaxed max-w-sm mb-4 opacity-80 group-hover:opacity-100 transition-opacity">
                  {doc.description}
                </p>

                <div className="flex items-center text-sm font-medium text-white/50 group-hover:text-white transition-colors">
                  <Eye className="w-4 h-4 mr-2" />
                  <span>View Document</span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* PDF Viewer Modal */}
        {activeDoc !== null && (
          <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-8">
            <div className="w-full h-full max-w-6xl bg-card border border-border rounded-xl overflow-hidden shadow-2xl relative flex flex-col">
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-border bg-card/50">
                <h4 className="font-medium text-foreground">
                  {documents.find(d => d.driveUrl === activeDoc)?.title || 'Document'}
                </h4>
                <button
                  onClick={() => setActiveDoc(null)}
                  className="p-2 hover:bg-muted rounded-full transition-colors text-muted-foreground hover:text-foreground"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Document Frame */}
              <div className="flex-1 bg-white relative">
                {activeDoc ? (
                  <iframe
                    src={activeDoc}
                    className="w-full h-full"
                    title="Document Viewer"
                    allow="autoplay"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-muted-foreground p-8 text-center bg-card">
                    <p>Document link not yet provided.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
