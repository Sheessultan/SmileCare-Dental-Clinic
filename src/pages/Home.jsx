import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import LocationSelector from '../components/LocationSelector';
import DoctorCard from '../components/DoctorCard';
import ClinicCard from '../components/ClinicCard';
import FaIcon from '../components/FaIcon';
import StatsCounter from '../components/StatsCounter';
import PainSelectionSection from '../components/home/PainSelectionSection';
import EmergencyCareSection from '../components/home/EmergencyCareSection';
import FaqSection from '../components/FaqSection';
import ExercisesSection from '../components/home/ExercisesSection';
import PackagesSection from '../components/home/PackagesSection';
import PhysioFeedSection from '../components/home/PhysioFeedSection';
import GlobalSearch from '../components/GlobalSearch';
import DentalServicesSection from '../components/home/DentalServicesSection';
import WhyChooseUsSection from '../components/home/WhyChooseUsSection';
import SmileGallerySection from '../components/home/SmileGallerySection';
import AISmileAssessmentSection from '../components/home/AISmileAssessmentSection';
import ToothModelViewerSection from '../components/home/ToothModelViewerSection';
import KidsDentistrySection from '../components/home/KidsDentistrySection';
import InsuranceEmiSection from '../components/home/InsuranceEmiSection';
import ContactAppointmentSection from '../components/home/ContactAppointmentSection';
import { useLocation } from '../contexts/LocationContext';
import { treatments, conditions } from '../services/api';
import { SITE_FAQS } from '../constants/supportPages';
import { SITE_NAME, SITE_TAGLINE } from '../constants/branding';

const BOOKING_TYPES = [
  { title: 'Dental Consultation', desc: 'Comprehensive oral examination with expert dentists', icon: 'fa-tooth', color: 'from-primary-400/20 to-teal-400/20', iconColor: 'text-primary-600' },
  { title: 'Emergency Dental Care', desc: 'Urgent care for tooth pain, trauma & infections', icon: 'fa-truck-medical', color: 'from-red-400/20 to-rose-400/20', iconColor: 'text-red-600' },
  { title: 'Clinic Visit', desc: 'Premium dental clinics with modern equipment', icon: 'fa-chair', color: 'from-secondary-400/20 to-blue-400/20', iconColor: 'text-secondary-600' },
  { title: 'Video Consultation', desc: 'HD video sessions for follow-ups & advice', icon: 'fa-video', color: 'from-violet-400/20 to-purple-400/20', iconColor: 'text-violet-600' },
];

const STEPS = [
  { step: '01', title: 'Select Service', desc: 'Consultation, emergency, clinic or video', icon: 'fa-tooth' },
  { step: '02', title: 'Choose Dentist', desc: 'Browse verified dentists with ratings', icon: 'fa-user-doctor' },
  { step: '03', title: 'Pick Date & Time', desc: 'Select slot and describe your dental problem', icon: 'fa-calendar-days' },
  { step: '04', title: 'Pay & Confirm', desc: 'Secure Razorpay payment with EMI options', icon: 'fa-credit-card' },
];

const HERO_FEATURES = [
  { label: 'Video Consult', icon: 'fa-video' },
  { label: 'Clinic Visit', icon: 'fa-chair' },
  { label: 'Emergency', icon: 'fa-truck-medical' },
  { label: 'Oral Care', icon: 'fa-tooth' },
];

const TESTIMONIALS = [
  { name: 'Rahul M.', city: 'Mumbai', text: 'My smile makeover was incredible! Pain-free treatment and amazing results in just 3 visits.', rating: 5 },
  { name: 'Priya S.', city: 'Pune', text: 'Best dental clinic experience. The teeth whitening treatment exceeded my expectations!', rating: 5 },
  { name: 'Amit K.', city: 'Delhi', text: 'Professional dentists, transparent pricing. Highly recommend SmileCare for dental implants.', rating: 5 },
];

const HOME_FAQS = SITE_FAQS.slice(0, 6);

const HERO_IMG = `${import.meta.env.BASE_URL}hero-illustration.svg`;

export default function Home() {
  const {
    nearbyDoctors,
    nearbyClinics,
    loading,
    requestGeolocation,
    refreshLocation,
    city,
    setShowSelector,
  } = useLocation();
  const [treatmentList, setTreatmentList] = useState([]);
  const [conditionList, setConditionList] = useState([]);
  const [heroImgOk, setHeroImgOk] = useState(true);

  useEffect(() => {
    treatments.list().then((res) => setTreatmentList((res.data || []).slice(0, 3))).catch(() => {});
    conditions.list().then((res) => setConditionList((res.data || []).slice(0, 3))).catch(() => {});
  }, []);

  const defaultTreatments = [
    { id: 1, title: 'Root Canal', slug: 'root-canal', short_description: 'Pain-free endodontic dental treatment', icon: 'fa-tooth' },
    { id: 2, title: 'Teeth Whitening', slug: 'teeth-whitening', short_description: 'Professional whitening for a brighter smile', icon: 'fa-sun' },
    { id: 3, title: 'Dental Implants', slug: 'dental-implants', short_description: 'Permanent tooth replacement solutions', icon: 'fa-screwdriver' },
  ];

  const displayTreatments = treatmentList.length
    ? treatmentList.map((t, i) => ({ ...t, icon: defaultTreatments[i % 3].icon }))
    : defaultTreatments;

  const defaultConditions = [
    { id: 1, title: 'Tooth Decay', slug: 'tooth-decay', description: 'Cavity treatment & smile restoration', category: 'dental', icon: 'fa-tooth' },
    { id: 2, title: 'Gum Disease', slug: 'gum-disease', description: 'Periodontal care for healthy gums', category: 'gum', icon: 'fa-heart-pulse' },
    { id: 3, title: 'Dental Issue', slug: 'dental-issue', description: 'Comprehensive diagnosis & dental recovery', category: 'general', icon: 'fa-kit-medical' },
  ];

  const conditionIcons = ['fa-tooth', 'fa-heart-pulse', 'fa-kit-medical'];
  const displayConditions = conditionList.length
    ? conditionList.map((c, i) => ({ ...c, icon: conditionIcons[i % 3] }))
    : defaultConditions;

  return (
    <div className="relative overflow-x-hidden page-enter">
      <Navbar />
      <LocationSelector />

      <div className="mesh-blob w-96 h-96 bg-primary-400 -top-48 -right-48 animate-pulse-soft hidden md:block" />
      <div className="mesh-blob w-80 h-80 bg-secondary-300 bottom-1/3 -left-40 animate-float hidden md:block" />

      {/* HERO */}
      <section className="relative flex items-center overflow-hidden py-8 pb-14 md:py-16 md:pb-20">
        <div className="hero-section-bg" aria-hidden>
          <span className="hero-orb hero-orb--cyan" />
          <span className="hero-orb hero-orb--teal" />
          <span className="hero-orb hero-orb--violet" />
        </div>
        <div
          className="absolute inset-0 opacity-[0.15] mix-blend-overlay pointer-events-none"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-[1] w-full">
          <div className="grid lg:grid-cols-2 gap-6 lg:gap-12 items-center w-full">
            <div className="animate-slide-up text-white text-center md:text-left">
              <span className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1.5 rounded-full text-xs md:text-sm font-medium mb-3 md:mb-6 text-primary-50 shadow-lg shadow-black/10">
                <FaIcon icon="fa-tooth" className="text-primary-300 text-sm" />
                Premium Dental Hospital
              </span>
              <h1 className="text-2xl sm:text-4xl lg:text-6xl font-bold leading-tight tracking-tight text-white drop-shadow-sm">
                {SITE_TAGLINE.split('.')[0]}.{' '}
                <span className="bg-gradient-to-r from-primary-200 via-teal-100 to-white bg-clip-text text-transparent">
                  Healthy Smiles.
                </span>
              </h1>
              <p className="mt-3 md:mt-6 text-sm md:text-lg text-slate-200/95 max-w-xl leading-relaxed mx-auto md:mx-0">
                Welcome to {SITE_NAME} — expert dentists, modern equipment, and pain-free dental care for your entire family.
              </p>

              <div className="mt-5 md:mt-7">
                <GlobalSearch variant="hero" />
              </div>

              {city && (
                <p className="mt-3 md:mt-4 flex justify-center md:justify-start">
                  <span className="bg-primary-500/20 backdrop-blur-md border border-primary-400/35 px-3 py-1.5 rounded-full inline-flex items-center gap-1.5 text-xs md:text-sm font-medium text-primary-50 shadow-lg shadow-black/10">
                    <FaIcon icon="fa-location-dot" className="text-primary-300 text-xs" />
                    Near {city.name}
                  </span>
                </p>
              )}

              {heroImgOk && (
                <div className="md:hidden mt-4 flex justify-center">
                  <img
                    src={HERO_IMG}
                    alt=""
                    className="max-h-36 w-auto object-contain drop-shadow-lg"
                    onError={() => setHeroImgOk(false)}
                  />
                </div>
              )}
              <div className="mt-4 md:mt-8 flex flex-col sm:flex-row flex-wrap gap-2.5 md:gap-4 justify-center md:justify-start">
                <Link
                  to="/book"
                  className="inline-flex items-center justify-center gap-2 bg-white text-slate-900 font-bold px-5 py-3 md:px-8 md:py-3.5 rounded-xl text-sm md:text-base shadow-xl shadow-primary-900/25 hover:bg-primary-50 transition"
                >
                  Book Appointment
                  <FaIcon icon="fa-calendar-check" className="text-sm text-primary-500" />
                </Link>
                <Link
                  to="/emergency/book"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 md:px-8 md:py-3.5 text-sm md:text-base rounded-xl font-semibold text-white bg-red-500/90 border border-red-400/50 backdrop-blur-md hover:bg-red-600 transition"
                >
                  Emergency Dental Care
                  <FaIcon icon="fa-truck-medical" className="text-sm" />
                </Link>
              </div>
            </div>

            <div className="hidden md:flex items-center justify-center animate-fade-in h-full" style={{ animationDelay: '0.2s' }}>
              <div className="relative w-full max-h-[520px] flex items-center justify-center">
                <div className="absolute -inset-4 bg-gradient-to-br from-primary-400/30 via-teal-400/20 to-secondary-600/20 rounded-full blur-3xl" />
                {heroImgOk ? (
                  <img
                    src={HERO_IMG}
                    alt="Premium dental clinic illustration"
                    className="relative w-full max-w-md lg:max-w-lg max-h-[480px] object-contain drop-shadow-2xl animate-float"
                    onError={() => setHeroImgOk(false)}
                  />
                ) : (
                  <div className="glass-hero-panel p-8 relative">
                    <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary-400/30 rounded-full blur-2xl" />
                    <div className="space-y-4 relative">
                      <div className="glass-dark rounded-2xl p-5 flex items-center gap-4">
                        <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center">
                          <FaIcon icon="fa-tooth" className="text-2xl text-primary-200" />
                        </div>
                        <div>
                          <p className="font-semibold text-white">Expert Dentists</p>
                          <p className="text-primary-200 text-sm">Cosmetic · Implant · Pediatric · Ortho</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        {HERO_FEATURES.map((t) => (
                          <div key={t.label} className="bg-white/10 backdrop-blur rounded-xl p-4 border border-white/20 text-center">
                            <FaIcon icon={t.icon} className="text-xl text-primary-200 mb-2" />
                            <p className="text-white font-medium text-sm">{t.label}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 hidden sm:block">
          <svg viewBox="0 0 1440 80" fill="none" className="w-full h-8 md:h-auto">
            <path d="M0 40L60 35C120 30 240 20 360 18.7C480 17 600 23 720 28C840 33 960 37 1080 35C1200 33 1320 25 1380 21.7L1440 18.7V80H1380C1320 80 1200 80 1080 80C960 80 840 80 720 80C600 80 480 80 360 80C240 80 120 80 60 80H0V40Z" fill="url(#wave)" fillOpacity="0.9" />
            <defs>
              <linearGradient id="wave" x1="0" y1="0" x2="0" y2="1">
                <stop stopColor="#f0fdfa" />
                <stop offset="1" stopColor="#f8fafc" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </section>

      <EmergencyCareSection />
      <DentalServicesSection />
      <WhyChooseUsSection />
      <StatsCounter />

      {/* BOOKING FLOW */}
      <section id="book-care" className="max-w-7xl mx-auto px-4 section-pad">
        <div className="text-center mb-6 md:mb-12">
          <h2 className="section-title">Book Your Dental Session</h2>
          <p className="section-subtitle mx-auto mt-2">Consultation · Emergency · Clinic · Video</p>
        </div>
        <div className="mobile-scroll-x md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-6 stagger-children">
          {BOOKING_TYPES.map((f) => (
            <Link
              key={f.title}
              to={f.title.includes('Emergency') ? '/emergency/book' : '/book'}
              className={`mobile-scroll-item glass-card text-center bg-gradient-to-br ${f.color} p-4 md:p-6 block`}
            >
              <div className={`w-12 h-12 md:w-16 md:h-16 mx-auto mb-3 rounded-xl bg-white/60 flex items-center justify-center ${f.iconColor}`}>
                <FaIcon icon={f.icon} className="text-2xl md:text-3xl" />
              </div>
              <h3 className="font-bold text-base md:text-lg text-slate-800">{f.title}</h3>
              <p className="text-slate-600 mt-2 text-xs md:text-sm line-clamp-2">{f.desc}</p>
              <span className="inline-flex items-center gap-1 mt-3 text-primary-600 font-semibold text-sm">
                Book now <FaIcon icon="fa-arrow-right" className="text-xs" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section-pad relative px-4">
        <div className="absolute inset-0 glass opacity-50 rounded-2xl md:rounded-3xl max-w-6xl mx-auto left-3 right-3 md:left-auto md:right-auto" />
        <div className="max-w-7xl mx-auto relative">
          <div className="text-center mb-6 md:mb-14">
            <h2 className="section-title">How It Works</h2>
            <p className="section-subtitle mx-auto mt-2">Book your dental appointment in under 2 minutes</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 stagger-children">
            {STEPS.map((s) => (
              <div key={s.step} className="glass-card relative overflow-hidden p-3 md:p-6">
                <span className="absolute -top-1 -right-1 text-4xl md:text-6xl font-black text-primary-100/80">{s.step}</span>
                <div className="relative">
                  <div className="w-9 h-9 md:w-12 md:h-12 rounded-lg md:rounded-xl bg-primary-600/90 text-white flex items-center justify-center mb-2 md:mb-4">
                    <FaIcon icon={s.icon} className="text-sm md:text-lg" />
                  </div>
                  <h3 className="font-bold text-sm md:text-lg text-slate-800">{s.title}</h3>
                  <p className="text-slate-600 text-xs mt-1 line-clamp-2 hidden sm:block">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MEET OUR DENTISTS */}
      <section id="doctors" className="max-w-7xl mx-auto px-4 section-pad">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-5 md:mb-10">
          <div>
            <h2 className="section-title flex items-center gap-2">
              <FaIcon icon="fa-user-doctor" className="text-primary-600 text-xl md:text-2xl" />
              Meet Our Dentists
            </h2>
            <p className="text-slate-600 mt-1 text-sm">
              {city ? `Top dentists in ${city.name}` : 'Experienced dentists near you'}
            </p>
          </div>
          <button type="button" onClick={refreshLocation} className="btn-outline text-xs md:text-sm py-2 px-3 inline-flex items-center gap-1.5">
            <FaIcon icon="fa-location-crosshairs" />
            Refresh
          </button>
        </div>

        {loading ? (
          <div className="space-y-3 md:grid md:grid-cols-3 md:gap-6 md:space-y-0">
            {[1, 2].map((i) => (
              <div key={i} className="glass-card h-20 md:h-48 animate-pulse bg-white/30" />
            ))}
          </div>
        ) : nearbyDoctors.length > 0 ? (
          <>
            <div className="space-y-3 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6 md:space-y-0">
              {nearbyDoctors.slice(0, 3).map((d) => (
                <div key={d.id} className="md:hidden">
                  <DoctorCard doctor={d} compact />
                </div>
              ))}
              {nearbyDoctors.slice(0, 6).map((d) => (
                <div key={`lg-${d.id}`} className="hidden md:block">
                  <DoctorCard doctor={d} />
                </div>
              ))}
            </div>
            <div className="text-center mt-5 md:mt-10">
              <Link to="/doctors" className="btn-primary inline-flex items-center gap-2 text-sm py-2.5 px-5">
                View All Dentists
                <FaIcon icon="fa-arrow-right" />
              </Link>
            </div>
          </>
        ) : (
          <div className="glass-card text-center py-8 md:py-16">
            <FaIcon icon="fa-location-dot" className="text-3xl md:text-4xl text-primary-600 mb-3" />
            <p className="text-slate-600 text-sm md:text-lg px-4">
              {city
                ? `No dentists listed in ${city.name} yet. Try another city nearby.`
                : 'Allow location or pick a city to see nearest dentists.'}
            </p>
            <div className="flex flex-wrap justify-center gap-2 mt-4">
              {!city && (
                <button type="button" onClick={requestGeolocation} className="btn-primary text-sm py-2.5 px-5 inline-flex items-center gap-2">
                  <FaIcon icon="fa-crosshairs" />
                  Detect location
                </button>
              )}
              <button type="button" onClick={() => setShowSelector(true)} className={city ? 'btn-primary text-sm py-2.5 px-5 inline-flex items-center gap-2' : 'btn-outline text-sm py-2.5 px-5 inline-flex items-center gap-2'}>
                <FaIcon icon="fa-location-dot" />
                {city ? 'Change city' : 'Select city'}
              </button>
            </div>
          </div>
        )}
      </section>

      {/* CLINICS */}
      <section id="clinics" className="max-w-7xl mx-auto px-4 section-pad pt-0">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-5 md:mb-10">
          <div>
            <h2 className="section-title flex items-center gap-2">
              <FaIcon icon="fa-hospital" className="text-secondary-600 text-xl md:text-2xl" />
              Our Dental Clinics
            </h2>
            <p className="text-slate-600 mt-1 text-sm">
              {city ? `Modern clinics in ${city.name}` : 'Premium dental clinics near you'}
            </p>
          </div>
          <button type="button" onClick={refreshLocation} className="btn-outline text-xs md:text-sm py-2 px-3 inline-flex items-center gap-1.5">
            <FaIcon icon="fa-location-crosshairs" />
            Refresh
          </button>
        </div>

        {loading ? (
          <div className="space-y-3 md:grid md:grid-cols-3 md:gap-6 md:space-y-0">
            {[1, 2].map((i) => (
              <div key={i} className="glass-card h-20 md:h-48 animate-pulse bg-white/30" />
            ))}
          </div>
        ) : nearbyClinics.length > 0 ? (
          <>
            <div className="space-y-3 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6 md:space-y-0">
              {nearbyClinics.slice(0, 3).map((c) => (
                <div key={c.id} className="md:hidden">
                  <ClinicCard clinic={c} compact />
                </div>
              ))}
              {nearbyClinics.slice(0, 6).map((c) => (
                <div key={`lg-clinic-${c.id}`} className="hidden md:block">
                  <ClinicCard clinic={c} />
                </div>
              ))}
            </div>
            <div className="text-center mt-5 md:mt-10">
              <Link to="/book?type=clinic" className="btn-primary inline-flex items-center gap-2 text-sm py-2.5 px-5">
                Book clinic visit
                <FaIcon icon="fa-arrow-right" />
              </Link>
            </div>
          </>
        ) : (
          <div className="glass-card text-center py-8 md:py-16">
            <FaIcon icon="fa-hospital" className="text-3xl md:text-4xl text-secondary-600 mb-3" />
            <p className="text-slate-600 text-sm md:text-lg px-4">
              No dental clinics in your area yet. Try another city or book a video consultation.
            </p>
            <div className="flex flex-wrap justify-center gap-2 mt-4">
              <button type="button" onClick={() => setShowSelector(true)} className="btn-primary text-sm py-2.5 px-5 inline-flex items-center gap-2">
                <FaIcon icon="fa-location-dot" />
                Select city
              </button>
              <Link to="/book?type=online" className="btn-outline text-sm py-2.5 px-5 inline-flex items-center gap-2">
                Video consultation
              </Link>
            </div>
          </div>
        )}
      </section>

      <PainSelectionSection />
      <AISmileAssessmentSection />
      <SmileGallerySection />
      <ToothModelViewerSection />

      {/* TREATMENTS */}
      <section className="max-w-7xl mx-auto px-4 section-pad">
        <div className="glass-strong rounded-2xl md:rounded-3xl p-4 md:p-12">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3 mb-5 md:mb-10">
            <div>
              <h2 className="section-title flex items-center gap-2">
                <FaIcon icon="fa-kit-medical" className="text-primary-600 text-xl" />
                Dental Treatments
              </h2>
              <p className="text-slate-600 text-sm mt-1">Expert dental treatment & smile restoration</p>
            </div>
            <Link to="/treatments" className="btn-outline text-xs md:text-sm py-2 px-3 inline-flex items-center gap-1">
              View all <FaIcon icon="fa-arrow-right" className="text-xs" />
            </Link>
          </div>
          <div className="mobile-scroll-x md:grid md:grid-cols-3 md:gap-6 stagger-children">
            {displayTreatments.map((t) => (
              <Link key={t.id} to={`/treatments/${t.slug}`} className="mobile-scroll-item glass-card group block p-4">
                <FaIcon icon={t.icon} className="text-xl text-primary-600 mb-2" />
                <h3 className="font-bold text-base text-slate-800">{t.title}</h3>
                <p className="text-slate-600 text-xs mt-1 line-clamp-2">{t.short_description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CONDITIONS */}
      <section className="max-w-7xl mx-auto px-4 section-pad">
        <div className="glass-strong rounded-2xl md:rounded-3xl p-4 md:p-12">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3 mb-5 md:mb-10">
            <div>
              <h2 className="section-title flex items-center gap-2">
                <FaIcon icon="fa-notes-medical" className="text-primary-600 text-xl" />
                Dental Conditions
              </h2>
              <p className="text-slate-600 text-sm mt-1">Tooth problems & gum disease programs</p>
            </div>
            <Link to="/conditions" className="btn-outline text-xs md:text-sm py-2 px-3 inline-flex items-center gap-1">
              View all <FaIcon icon="fa-arrow-right" className="text-xs" />
            </Link>
          </div>
          <div className="mobile-scroll-x md:grid md:grid-cols-3 md:gap-6 stagger-children">
            {displayConditions.map((c) => (
              <Link key={c.id} to={`/conditions/${c.slug}`} className="mobile-scroll-item glass-card group block p-4">
                <FaIcon icon={c.icon} className="text-xl text-secondary-600 mb-2" />
                <span className="badge bg-secondary-100/80 text-secondary-800 capitalize text-[10px]">{c.category}</span>
                <h3 className="font-bold text-base text-slate-800 mt-2">{c.title}</h3>
                <p className="text-slate-600 text-xs mt-1 line-clamp-2">{c.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <PackagesSection />
      <ExercisesSection />
      <KidsDentistrySection />
      <PhysioFeedSection />
      <InsuranceEmiSection />

      {/* TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 section-pad">
        <div className="text-center mb-5 md:mb-12">
          <h2 className="section-title">Patient Testimonials</h2>
          <p className="section-subtitle mx-auto mt-2">Stories from our happy patients</p>
        </div>
        <div className="mobile-scroll-x md:grid md:grid-cols-3 md:gap-6 stagger-children">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="mobile-scroll-item glass-card p-4">
              <div className="flex gap-0.5 text-amber-500 mb-2 text-sm">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <FaIcon key={i} icon="fa-star" />
                ))}
              </div>
              <p className="text-slate-700 text-sm italic line-clamp-3">&ldquo;{t.text}&rdquo;</p>
              <p className="font-semibold text-slate-800 text-sm mt-3">{t.name} · {t.city}</p>
            </div>
          ))}
        </div>
      </section>

      <FaqSection items={HOME_FAQS} />
      <ContactAppointmentSection />

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 pb-6 md:pb-8 pt-2">
        <div className="relative rounded-2xl md:rounded-3xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-primary-600 via-primary-700 to-secondary-700" />
          <div className="relative glass-dark rounded-2xl md:rounded-3xl p-6 md:p-16 text-center text-white">
            <h2 className="text-xl md:text-4xl font-bold">Start Your Smile Journey Today</h2>
            <p className="mt-2 md:mt-4 text-primary-100 text-sm md:text-lg max-w-xl mx-auto">
              Join thousands who trust {SITE_NAME}.
            </p>
            <div className="mt-4 md:mt-8 flex flex-col sm:flex-row justify-center gap-2.5 md:gap-4">
              <Link to="/register" className="inline-flex items-center justify-center gap-2 bg-white text-primary-700 font-bold px-5 py-3 rounded-xl text-sm md:text-base">
                <FaIcon icon="fa-user-plus" />
                Create Account
              </Link>
              <Link to="/doctors" className="btn-glass inline-flex items-center justify-center gap-2 px-5 py-3 text-sm md:text-base">
                Browse Dentists
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
