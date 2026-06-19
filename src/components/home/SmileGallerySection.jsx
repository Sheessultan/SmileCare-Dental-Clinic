import { useState } from 'react';
import { motion } from 'framer-motion';
import FaIcon from '../FaIcon';

const GALLERY = [
  { id: 1, label: 'Teeth Whitening', before: '#94A3B8', after: '#F8FAFC' },
  { id: 2, label: 'Smile Makeover', before: '#CBD5E1', after: '#FFFFFF' },
  { id: 3, label: 'Dental Implants', before: '#64748B', after: '#E2E8F0' },
  { id: 4, label: 'Braces Treatment', before: '#94A3B8', after: '#F1F5F9' },
];

function GalleryCard({ item }) {
  const [slider, setSlider] = useState(50);

  return (
    <div className="glass-card overflow-hidden p-0">
      <div className="relative h-40 md:h-52 overflow-hidden rounded-t-xl md:rounded-t-2xl cursor-ew-resize select-none">
        <div className="absolute inset-0 flex items-center justify-center" style={{ background: item.before }}>
          <FaIcon icon="fa-face-frown" className="text-4xl text-slate-500 opacity-40" />
          <span className="absolute bottom-2 left-2 text-[10px] font-bold uppercase bg-black/40 text-white px-2 py-0.5 rounded">Before</span>
        </div>
        <div
          className="absolute inset-0 flex items-center justify-center overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - slider}% 0 0)`, background: item.after }}
        >
          <FaIcon icon="fa-face-smile-beam" className="text-4xl text-primary-500 opacity-60" />
          <span className="absolute bottom-2 right-2 text-[10px] font-bold uppercase bg-primary-600/80 text-white px-2 py-0.5 rounded">After</span>
        </div>
        <div className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg" style={{ left: `${slider}%` }} />
        <input
          type="range"
          min="10"
          max="90"
          value={slider}
          onChange={(e) => setSlider(Number(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
          aria-label={`Compare before and after for ${item.label}`}
        />
      </div>
      <div className="p-3 md:p-4">
        <h3 className="font-bold text-sm md:text-base text-slate-800">{item.label}</h3>
        <p className="text-xs text-slate-500 mt-0.5">Drag to compare results</p>
      </div>
    </div>
  );
}

export default function SmileGallerySection() {
  return (
    <section className="max-w-7xl mx-auto px-4 section-pad" aria-labelledby="smile-gallery-heading">
      <div className="glass-strong rounded-2xl md:rounded-3xl p-4 md:p-10">
        <div className="text-center mb-6 md:mb-10">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-secondary-700 bg-secondary-50 px-3 py-1 rounded-full mb-3">
            <FaIcon icon="fa-images" />
            Transformations
          </span>
          <h2 id="smile-gallery-heading" className="section-title">Before & After Smile Gallery</h2>
          <p className="section-subtitle mx-auto mt-2">Real patient smile restorations</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {GALLERY.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
            >
              <GalleryCard item={item} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
