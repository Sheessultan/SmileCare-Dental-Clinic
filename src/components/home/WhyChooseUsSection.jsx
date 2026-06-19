import { motion } from 'framer-motion';
import FaIcon from '../FaIcon';

const WHY_CHOOSE = [
  { title: 'Experienced Dentists', desc: 'Board-certified specialists with 10+ years of expertise', icon: 'fa-user-doctor', iconColor: 'text-primary-600' },
  { title: 'Digital X-Ray', desc: 'Low-radiation digital imaging for precise diagnosis', icon: 'fa-x-ray', iconColor: 'text-secondary-600' },
  { title: 'Pain-Free Treatment', desc: 'Advanced anesthesia & sedation for comfortable care', icon: 'fa-shield-heart', iconColor: 'text-emerald-600' },
  { title: 'Modern Equipment', desc: 'State-of-the-art dental chairs & laser technology', icon: 'fa-chair', iconColor: 'text-primary-700' },
  { title: 'Emergency Care', desc: '24/7 emergency dental support when you need it most', icon: 'fa-truck-medical', iconColor: 'text-red-600' },
  { title: 'Affordable Pricing', desc: 'Transparent pricing with EMI & insurance support', icon: 'fa-indian-rupee-sign', iconColor: 'text-amber-600' },
];

export default function WhyChooseUsSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 section-pad" aria-labelledby="why-choose-heading">
      <div className="text-center mb-5 md:mb-12">
        <h2 id="why-choose-heading" className="section-title">Why Choose SmileCare?</h2>
        <p className="section-subtitle mx-auto mt-2">Premium dental experience you can trust</p>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6">
        {WHY_CHOOSE.map((w, idx) => (
          <motion.div
            key={w.title}
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: idx * 0.06 }}
            className="glass-card text-center p-3 md:p-6"
          >
            <div className={`w-10 h-10 md:w-14 md:h-14 mx-auto rounded-xl bg-white/60 flex items-center justify-center ${w.iconColor}`}>
              <FaIcon icon={w.icon} className="text-lg md:text-2xl" />
            </div>
            <h3 className="font-bold text-slate-800 mt-2 md:mt-4 text-xs md:text-base">{w.title}</h3>
            <p className="text-slate-600 text-[11px] md:text-sm mt-1 line-clamp-2 hidden sm:block">{w.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
