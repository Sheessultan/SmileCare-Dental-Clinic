import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import FaIcon from '../FaIcon';

const FEATURES = [
  { icon: 'fa-child', title: 'Kid-Friendly Environment', desc: 'Colorful, calm spaces designed for little ones' },
  { icon: 'fa-face-smile', title: 'Gentle Approach', desc: 'Patient dentists trained in pediatric dental care' },
  { icon: 'fa-shield', title: 'Preventive Care', desc: 'Fluoride treatments, sealants & oral hygiene education' },
  { icon: 'fa-gamepad', title: 'Fun & Educational', desc: 'Interactive games that teach brushing habits' },
];

export default function KidsDentistrySection() {
  return (
    <section className="max-w-7xl mx-auto px-4 section-pad pt-0" aria-labelledby="kids-dentistry-heading">
      <div className="relative overflow-hidden rounded-2xl md:rounded-3xl">
        <div className="absolute inset-0 bg-gradient-to-r from-pink-50 via-amber-50 to-sky-50" />
        <div className="absolute top-0 right-0 w-64 h-64 bg-pink-200/30 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-sky-200/30 rounded-full blur-3xl" />

        <div className="relative z-[1] p-6 md:p-12 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-pink-100 text-pink-700 px-3 py-1 text-xs font-bold uppercase tracking-wider">
              <FaIcon icon="fa-child" />
              Kids Dentistry
            </span>
            <h2 id="kids-dentistry-heading" className="mt-4 text-2xl md:text-4xl font-bold text-slate-800 leading-tight">
              Happy Smiles Start Young
            </h2>
            <p className="mt-3 text-slate-600 text-sm md:text-base max-w-lg">
              Our pediatric dentistry team makes every visit fun, comfortable, and educational — building healthy habits for life.
            </p>
            <Link to="/book" className="btn-primary inline-flex items-center gap-2 mt-6 text-sm">
              Book Kids Appointment
              <FaIcon icon="fa-calendar-check" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3 md:gap-4">
            {FEATURES.map((f, idx) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="glass-card p-4"
              >
                <FaIcon icon={f.icon} className="text-2xl text-pink-500 mb-2" />
                <h3 className="font-bold text-sm text-slate-800">{f.title}</h3>
                <p className="text-xs text-slate-600 mt-1">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
