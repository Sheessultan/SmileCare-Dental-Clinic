import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import FaIcon from '../FaIcon';

const OPTIONS = [
  {
    icon: 'fa-file-shield',
    title: 'Insurance Support',
    desc: 'We accept major dental insurance plans. Our team helps with claims & pre-authorization.',
    color: 'text-secondary-600 bg-secondary-50',
  },
  {
    icon: 'fa-credit-card',
    title: 'EMI Payment Option',
    desc: 'Flexible monthly installments on treatments above ₹10,000 via Razorpay — zero hidden charges.',
    color: 'text-primary-600 bg-primary-50',
  },
  {
    icon: 'fa-whatsapp',
    title: 'WhatsApp Booking',
    desc: 'Book appointments instantly via WhatsApp. Quick responses from our care team.',
    color: 'text-emerald-600 bg-emerald-50',
  },
];

export default function InsuranceEmiSection() {
  return (
    <section className="max-w-7xl mx-auto px-4 section-pad pt-0" aria-labelledby="insurance-emi-heading">
      <div className="text-center mb-6">
        <h2 id="insurance-emi-heading" className="section-title">Easy Payments & Support</h2>
        <p className="section-subtitle mx-auto mt-2">Quality dental care that fits your budget</p>
      </div>
      <div className="grid md:grid-cols-3 gap-4 md:gap-6">
        {OPTIONS.map((opt, idx) => (
          <motion.div
            key={opt.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="glass-card p-5 md:p-6 text-center"
          >
            <div className={`w-12 h-12 mx-auto rounded-xl flex items-center justify-center ${opt.color}`}>
              <FaIcon icon={opt.icon} className="text-xl" />
            </div>
            <h3 className="font-bold text-slate-800 mt-4">{opt.title}</h3>
            <p className="text-sm text-slate-600 mt-2">{opt.desc}</p>
          </motion.div>
        ))}
      </div>
      <div className="text-center mt-6">
        <Link to="/book" className="btn-outline inline-flex items-center gap-2 text-sm">
          View Dental Care Packages
          <FaIcon icon="fa-arrow-right" />
        </Link>
      </div>
    </section>
  );
}
