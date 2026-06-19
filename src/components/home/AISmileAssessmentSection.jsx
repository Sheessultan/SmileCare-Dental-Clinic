import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import FaIcon from '../FaIcon';

const QUESTIONS = [
  { q: 'How often do you brush?', options: ['Once a day', 'Twice a day', 'Rarely'] },
  { q: 'Do you experience tooth sensitivity?', options: ['Never', 'Sometimes', 'Often'] },
  { q: 'When was your last dental checkup?', options: ['Within 6 months', '6–12 months ago', 'Over a year ago'] },
];

function getScore(answers) {
  let score = 85;
  if (answers[0] === 'Rarely') score -= 20;
  if (answers[0] === 'Once a day') score -= 8;
  if (answers[1] === 'Often') score -= 15;
  if (answers[1] === 'Sometimes') score -= 7;
  if (answers[2] === 'Over a year ago') score -= 18;
  if (answers[2] === '6–12 months ago') score -= 8;
  return Math.max(40, Math.min(98, score));
}

export default function AISmileAssessmentSection() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [done, setDone] = useState(false);

  const handleAnswer = (option) => {
    const next = { ...answers, [step]: option };
    setAnswers(next);
    if (step < QUESTIONS.length - 1) {
      setStep(step + 1);
    } else {
      setDone(true);
    }
  };

  const score = done ? getScore(Object.values(answers)) : null;

  return (
    <section className="max-w-7xl mx-auto px-4 section-pad pt-0" aria-labelledby="ai-smile-heading">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative overflow-hidden rounded-2xl md:rounded-3xl"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-primary-700 to-secondary-700" />
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.4),transparent_50%)]" />

        <div className="relative z-[1] grid md:grid-cols-2 gap-6 p-6 md:p-12 items-center">
          <div className="text-white">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider">
              <FaIcon icon="fa-wand-magic-sparkles" />
              AI Powered
            </span>
            <h2 id="ai-smile-heading" className="mt-4 text-2xl md:text-4xl font-bold leading-tight">
              AI Smile Assessment
            </h2>
            <p className="mt-3 text-sm md:text-base text-primary-100/95 max-w-md">
              Get an instant oral health score and personalized recommendations from our smart assessment tool.
            </p>
          </div>

          <div className="bg-white/95 backdrop-blur-xl rounded-2xl p-5 md:p-8 shadow-2xl">
            {!done ? (
              <>
                <p className="text-xs font-bold text-primary-600 uppercase tracking-wider mb-1">
                  Question {step + 1} of {QUESTIONS.length}
                </p>
                <h3 className="font-bold text-slate-800 text-lg mb-4">{QUESTIONS[step].q}</h3>
                <div className="space-y-2">
                  {QUESTIONS[step].options.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleAnswer(opt)}
                      className="w-full text-left px-4 py-3 rounded-xl border-2 border-slate-200 hover:border-primary-400 hover:bg-primary-50 transition font-medium text-slate-700 text-sm"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <div className="text-center">
                <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center text-white text-3xl font-bold shadow-lg">
                  {score}
                </div>
                <p className="text-sm text-slate-500 mt-2">Smile Health Score</p>
                <h3 className="font-bold text-xl text-slate-800 mt-4">
                  {score >= 80 ? 'Great oral health!' : score >= 60 ? 'Room for improvement' : 'We recommend a checkup'}
                </h3>
                <p className="text-sm text-slate-600 mt-2">
                  Book a consultation for a complete dental evaluation.
                </p>
                <Link to="/book" className="btn-primary inline-flex items-center gap-2 mt-5 text-sm">
                  Book Consultation
                  <FaIcon icon="fa-calendar-check" />
                </Link>
                <button
                  type="button"
                  onClick={() => { setDone(false); setStep(0); setAnswers({}); }}
                  className="block mx-auto mt-3 text-xs text-primary-600 hover:underline"
                >
                  Retake assessment
                </button>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
