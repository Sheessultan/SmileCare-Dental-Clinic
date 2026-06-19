import { useState } from 'react';
import { motion } from 'framer-motion';
import FaIcon from '../FaIcon';

const TEETH = [
  { id: 'upper-right', label: 'Upper Right Molar', status: 'healthy' },
  { id: 'upper-center', label: 'Upper Incisors', status: 'healthy' },
  { id: 'upper-left', label: 'Upper Left Molar', status: 'cavity' },
  { id: 'lower-right', label: 'Lower Right Molar', status: 'healthy' },
  { id: 'lower-center', label: 'Lower Incisors', status: 'whitening' },
  { id: 'lower-left', label: 'Lower Left Molar', status: 'healthy' },
];

const STATUS_COLOR = {
  healthy: 'bg-emerald-400 border-emerald-500',
  cavity: 'bg-red-400 border-red-500',
  whitening: 'bg-amber-300 border-amber-500',
};

const STATUS_LABEL = {
  healthy: 'Healthy',
  cavity: 'Needs attention',
  whitening: 'Whitening candidate',
};

export default function ToothModelViewerSection() {
  const [active, setActive] = useState(TEETH[0]);

  return (
    <section className="max-w-7xl mx-auto px-4 section-pad pt-0" aria-labelledby="tooth-model-heading">
      <div className="glass-strong rounded-2xl md:rounded-3xl p-4 md:p-10">
        <div className="text-center mb-6 md:mb-8">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary-700 bg-primary-50 px-3 py-1 rounded-full mb-3">
            <FaIcon icon="fa-cube" />
            Interactive
          </span>
          <h2 id="tooth-model-heading" className="section-title">3D Tooth Model Viewer</h2>
          <p className="section-subtitle mx-auto mt-2">Tap each tooth to explore its condition</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 items-center">
          <motion.div
            className="relative mx-auto w-full max-w-xs aspect-square"
            initial={{ opacity: 0, rotateY: -10 }}
            whileInView={{ opacity: 1, rotateY: 0 }}
            viewport={{ once: true }}
          >
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary-100 to-secondary-100 blur-2xl opacity-60" />
            <div className="relative grid grid-cols-3 gap-2 p-6">
              {TEETH.map((tooth) => (
                <button
                  key={tooth.id}
                  type="button"
                  onClick={() => setActive(tooth)}
                  className={`aspect-square rounded-lg border-2 transition-all duration-300 flex items-center justify-center ${
                    STATUS_COLOR[tooth.status]
                  } ${active.id === tooth.id ? 'scale-110 ring-4 ring-primary-300 shadow-lg z-10' : 'hover:scale-105 opacity-90'}`}
                  aria-label={tooth.label}
                  aria-pressed={active.id === tooth.id}
                >
                  <FaIcon icon="fa-tooth" className="text-white text-lg md:text-xl drop-shadow" />
                </button>
              ))}
            </div>
          </motion.div>

          <div className="glass-card p-5 md:p-8">
            <FaIcon icon="fa-tooth" className="text-3xl text-primary-600 mb-3" />
            <h3 className="font-bold text-xl text-slate-800">{active.label}</h3>
            <span className={`inline-block mt-2 text-xs font-bold uppercase px-3 py-1 rounded-full ${
              active.status === 'healthy' ? 'bg-emerald-100 text-emerald-800' :
              active.status === 'cavity' ? 'bg-red-100 text-red-800' :
              'bg-amber-100 text-amber-800'
            }`}>
              {STATUS_LABEL[active.status]}
            </span>
            <p className="text-slate-600 text-sm mt-4 leading-relaxed">
              {active.status === 'healthy' && 'This tooth is in excellent condition. Continue regular brushing and flossing.'}
              {active.status === 'cavity' && 'A cavity may be forming. Schedule a dental session for examination and treatment.'}
              {active.status === 'whitening' && 'This tooth could benefit from professional teeth whitening treatment.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
