import ScrollReveal from '@/components/ui/ScrollReveal'
import type { ClinicConfig } from '@/lib/types'

// Default gallery images per type — real Unsplash medical photos
const GALLERY: Record<string, { src: string; label: string; span?: string }[]> = {
  dental: [
    { src: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=700&h=500&fit=crop&q=80', label: 'Dental Checkup',        span: 'row-span-2' },
    { src: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=700&h=400&fit=crop&q=80', label: 'Teeth Whitening'                          },
    { src: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=700&h=400&fit=crop&q=80', label: 'Root Canal Treatment'                     },
    { src: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=700&h=500&fit=crop&q=80', label: 'Dental Implants',       span: 'row-span-2' },
    { src: 'https://images.unsplash.com/photo-1571942676516-bcab84649e44?w=700&h=400&fit=crop&q=80', label: 'Orthodontics & Braces'                    },
    { src: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=700&h=400&fit=crop&q=80', label: 'Modern Clinic Setup'                      },
  ],
  skin: [
    { src: 'https://images.unsplash.com/photo-1612349316228-5942a9b489c2?w=700&h=500&fit=crop&q=80', label: 'Skin Treatment',        span: 'row-span-2' },
    { src: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=700&h=400&fit=crop&q=80', label: 'Facial & Cleanup'                         },
    { src: 'https://images.unsplash.com/photo-1559599238-308793637427?w=700&h=400&fit=crop&q=80', label: 'Laser Treatment'                             },
    { src: 'https://images.unsplash.com/photo-1487412947147-5cebf100d974?w=700&h=500&fit=crop&q=80', label: 'Hair PRP Therapy',      span: 'row-span-2' },
    { src: 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=700&h=400&fit=crop&q=80', label: 'Anti-Aging Treatment'                     },
    { src: 'https://images.unsplash.com/photo-1576426863848-c21f53c60b19?w=700&h=400&fit=crop&q=80', label: 'Dermatology Clinic'                       },
  ],
  general: [
    { src: 'https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=700&h=500&fit=crop&q=80', label: 'Patient Consultation',   span: 'row-span-2' },
    { src: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?w=700&h=400&fit=crop&q=80', label: 'Diagnostic Lab'                           },
    { src: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=700&h=400&fit=crop&q=80', label: 'Health Checkup'                           },
    { src: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=700&h=500&fit=crop&q=80', label: 'Modern Clinic',        span: 'row-span-2' },
    { src: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=700&h=400&fit=crop&q=80', label: 'Child & Family Care'                         },
    { src: 'https://images.unsplash.com/photo-1631815589968-fdb09a223b1e?w=700&h=400&fit=crop&q=80', label: 'Vaccination Services'                     },
  ],
  generic: [
    { src: 'https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=700&h=500&fit=crop&q=80', label: 'Patient Consultation',   span: 'row-span-2' },
    { src: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?w=700&h=400&fit=crop&q=80', label: 'Diagnostic Services'                      },
    { src: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=700&h=400&fit=crop&q=80', label: 'Modern Equipment'                         },
    { src: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=700&h=500&fit=crop&q=80', label: 'Advanced Treatment',     span: 'row-span-2' },
    { src: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=700&h=400&fit=crop&q=80', label: 'Health Checkup'                           },
    { src: 'https://images.unsplash.com/photo-1631815589968-fdb09a223b1e?w=700&h=400&fit=crop&q=80', label: 'Preventive Care'                          },
  ],
}

export default function GallerySection({ config }: { config: ClinicConfig }) {
  const images = GALLERY[config.typeKey] ?? GALLERY.generic

  return (
    <section className="py-24 bg-gray-900 relative overflow-hidden">
      {/* Top glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[200px] opacity-10 blur-3xl pointer-events-none"
        style={{ background: config.data.color }}
      />

      <div className="relative max-w-6xl mx-auto px-6">
        <ScrollReveal className="text-center mb-14">
          <p className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: config.data.color }}>
            Our Work
          </p>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
            Treatments & Procedures
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            A glimpse into the care we provide every day at {config.name}
          </p>
        </ScrollReveal>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 auto-rows-[200px] gap-4">
          {images.map(({ src, label, span }, i) => (
            <ScrollReveal
              key={label}
              delay={i * 80}
              className={span ?? ''}
            >
              <div className="group relative w-full h-full rounded-2xl overflow-hidden cursor-pointer">
                {/* Image */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt={label}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />

                {/* Dark overlay always */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                {/* Label — always visible at bottom */}
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="text-white font-bold text-sm leading-tight">{label}</p>
                </div>

                {/* Hover overlay */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                  style={{ background: config.data.color + 'cc' }}
                >
                  <div className="text-center px-4">
                    <div className="text-white text-3xl mb-2">+</div>
                    <p className="text-white font-black text-base">{label}</p>
                    <p className="text-white/80 text-xs mt-1">at {config.name}</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* CTA below gallery */}
        <ScrollReveal className="text-center mt-12">
          <p className="text-gray-400 mb-6 text-sm">
            Want to see more? Visit us or book a consultation.
          </p>
          <a
            href={config.waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white font-bold px-8 py-4 rounded-full transition-all hover:-translate-y-0.5 shadow-lg"
          >
            📱 Book via WhatsApp
          </a>
        </ScrollReveal>
      </div>
    </section>
  )
}
