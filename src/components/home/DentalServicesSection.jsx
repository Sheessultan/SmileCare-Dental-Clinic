import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import FaIcon from '../FaIcon';

export const DENTAL_SERVICES = [
  { title: 'Root Canal Treatment', desc: 'Pain-free endodontic care with modern anesthesia', icon: 'fa-tooth', color: 'from-teal-400/20 to-cyan-400/20', iconColor: 'text-primary-600' },
  { title: 'Teeth Cleaning', desc: 'Professional scaling & polishing for a fresh smile', icon: 'fa-broom', color: 'from-blue-400/20 to-indigo-400/20', iconColor: 'text-secondary-600' },
  { title: 'Dental Implants', desc: 'Permanent tooth replacement with titanium implants', icon: 'fa-screwdriver', color: 'from-slate-400/20 to-teal-400/20', iconColor: 'text-primary-700' },
  { title: 'Smile Makeover', desc: 'Complete aesthetic transformation for your smile', icon: 'fa-face-smile', color: 'from-amber-400/20 to-orange-400/20', iconColor: 'text-amber-600' },
  { title: 'Teeth Whitening', desc: 'Laser & professional whitening for brighter teeth', icon: 'fa-sun', color: 'from-yellow-400/20 to-amber-400/20', iconColor: 'text-yellow-600' },
  { title: 'Braces & Aligners', desc: 'Metal braces, ceramic & invisible aligners', icon: 'fa-grip-lines', color: 'from-violet-400/20 to-purple-400/20', iconColor: 'text-violet-600' },
  { title: 'Wisdom Tooth Extraction', desc: 'Safe surgical removal with minimal discomfort', icon: 'fa-tooth', color: 'from-rose-400/20 to-red-400/20', iconColor: 'text-rose-600' },
  { title: 'Pediatric Dentistry', desc: 'Gentle dental care designed for children', icon: 'fa-child', color: 'from-pink-400/20 to-rose-400/20', iconColor: 'text-pink-600' },
  { title: 'Gum Treatment', desc: 'Periodontal care for healthy gums & fresh breath', icon: 'fa-heart-pulse', color: 'from-emerald-400/20 to-teal-400/20', iconColor: 'text-emerald-600' },
  { title: 'Cosmetic Dentistry', desc: 'Veneers, bonding & aesthetic enhancements', icon: 'fa-wand-magic-sparkles', color: 'from-fuchsia-400/20 to-pink-400/20', iconColor: 'text-fuchsia-600' },
];

export default function DentalServicesSection() {
  return (
    <section id="services" className="max-w-7xl mx-auto px-4 section-pad" aria-labelledby="dental-services-heading">
      <div className="text-center mb-6 md:mb-12">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary-700 bg-primary-50 px-3 py-1 rounded-full mb-3">
          <FaIcon icon="fa-tooth" />
          Our Services
        </span>
        <h2 id="dental-services-heading" className="section-title">Comprehensive Dental Care</h2>
        <p className="section-subtitle mx-auto mt-2">World-class treatments for every smile</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-5 stagger-children">
        {DENTAL_SERVICES.map((s, idx) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: idx * 0.04 }}
          >
            <Link
              to="/book"
              className={`glass-card block h-full text-center bg-gradient-to-br ${s.color} p-3 md:p-5 group`}
            >
              <div className={`w-10 h-10 md:w-14 md:h-14 mx-auto mb-2 md:mb-3 rounded-xl bg-white/70 flex items-center justify-center ${s.iconColor} group-hover:scale-110 transition-transform`}>
                <FaIcon icon={s.icon} className="text-lg md:text-2xl" />
              </div>
              <h3 className="font-bold text-xs md:text-sm text-slate-800 leading-snug">{s.title}</h3>
              <p className="text-slate-600 mt-1 text-[10px] md:text-xs line-clamp-2 hidden sm:block">{s.desc}</p>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
