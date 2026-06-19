import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import FaIcon from '../FaIcon';
import { useContact } from '../../contexts/ContactContext';
import { displayContactText } from '../../utils/contactText';

export default function ContactAppointmentSection() {
  const contact = useContact();
  const phone = displayContactText(contact.phone);
  const address = displayContactText(contact.address);

  return (
    <section id="contact" className="max-w-7xl mx-auto px-4 section-pad pt-0" aria-labelledby="contact-appointment-heading">
      <div className="grid lg:grid-cols-2 gap-6 md:gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass-strong rounded-2xl md:rounded-3xl p-6 md:p-10"
        >
          <h2 id="contact-appointment-heading" className="section-title text-left">Contact & Appointment</h2>
          <p className="text-slate-600 text-sm mt-2">Visit our clinic or book online in minutes</p>

          <div className="mt-6 space-y-4">
            <a href={`tel:${phone.replace(/\s/g, '')}`} className="flex items-center gap-4 p-4 rounded-xl bg-red-50 border border-red-100 hover:bg-red-100 transition group">
              <span className="w-12 h-12 rounded-xl bg-red-500 text-white flex items-center justify-center shrink-0 group-hover:scale-110 transition">
                <FaIcon icon="fa-phone" />
              </span>
              <div>
                <p className="text-xs font-bold text-red-600 uppercase">Emergency Call</p>
                <p className="font-bold text-slate-800">{phone}</p>
              </div>
            </a>

            {address && (
              <div className="flex items-start gap-4 p-4 rounded-xl bg-white/60 border border-white/80">
                <span className="w-12 h-12 rounded-xl bg-primary-100 text-primary-600 flex items-center justify-center shrink-0">
                  <FaIcon icon="fa-location-dot" />
                </span>
                <div>
                  <p className="text-xs font-bold text-primary-600 uppercase">Clinic Location</p>
                  <p className="text-sm text-slate-700 mt-0.5">{address}</p>
                </div>
              </div>
            )}

            <Link to="/contact" className="btn-primary inline-flex items-center gap-2 w-full justify-center">
              Get Directions & Contact Form
              <FaIcon icon="fa-arrow-right" />
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl md:rounded-3xl overflow-hidden min-h-[280px] border border-slate-200 shadow-lg"
        >
          <iframe
            title="SmileCare Dental Clinic location"
            src="https://maps.google.com/maps?q=dental+clinic+mumbai&t=&z=13&ie=UTF8&iwloc=&output=embed"
            className="w-full h-full min-h-[280px] md:min-h-[360px] border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>
      </div>
    </section>
  );
}
