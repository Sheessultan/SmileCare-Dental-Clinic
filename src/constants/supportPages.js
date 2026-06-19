/** Shared content for FAQ, Contact, Cancellation Help */

export const CONTACT_INFO = {
  email: 'support@dental.codewavestudio.space',
  phone: '+91 98765 43210',
  whatsapp: '+919876543210',
  hours: 'Monday - Saturday, 9:00 AM - 9:00 PM IST | Emergency: 24/7',
  address: 'SmileCare Dental Clinic | Premium dental hospitals across India',
};

export const SITE_FAQS = [
  {
    q: 'How do I book a dental session?',
    a: 'Sign in, choose your city, pick a verified dentist, select dental consultation, emergency care, clinic visit, or video consultation, then complete the booking wizard and pay via Razorpay (EMI available). You receive email confirmation with your booking ID and session details.',
    icon: 'fa-calendar-check',
  },
  {
    q: 'Do I need an account to book?',
    a: 'Yes. Creating a free patient account lets us secure your dental records, send confirmations, and manage payments. You will be prompted to login or register before opening the booking form.',
    icon: 'fa-user',
  },
  {
    q: 'What dental services do you offer?',
    a: 'We offer root canal treatment, teeth cleaning, dental implants, smile makeover, teeth whitening, braces & aligners, wisdom tooth extraction, pediatric dentistry, gum treatment, and cosmetic dentistry.',
    icon: 'fa-tooth',
  },
  {
    q: 'Are your dentists verified?',
    a: 'Yes. Every dentist is license-verified by our admin team before accepting paid bookings. View qualifications, specialization, ratings, and fees on each profile.',
    icon: 'fa-circle-check',
  },
  {
    q: 'Do you accept dental insurance?',
    a: 'Yes. We support major dental insurance plans. Our team assists with claims and pre-authorization. EMI payment options are also available for treatments above ₹10,000.',
    icon: 'fa-file-shield',
  },
  {
    q: 'Is payment secure? Can I get a refund?',
    a: 'Payments use Razorpay with industry-standard encryption. Refunds follow our Refund & Cancellation Policy based on who cancels and how far in advance. See Cancellation Help for quick timelines.',
    icon: 'fa-lock',
  },
  {
    q: 'How do I cancel or reschedule?',
    a: 'For pending bookings, your dentist may accept or reject from their dashboard. To cancel a confirmed dental session, email support with your booking ID. Refund eligibility depends on notice period — see Cancellation Help.',
    icon: 'fa-calendar-xmark',
  },
  {
    q: 'What should I bring to a clinic visit?',
    a: 'Bring any previous dental X-rays, insurance card, list of medications, and arrive 10 minutes early for check-in. Our digital X-ray facility is available on-site.',
    icon: 'fa-x-ray',
  },
  {
    q: 'How do video consultations work?',
    a: 'After booking, you receive a secure video call link by email. Use a stable internet connection and good lighting so your dentist can assess your dental problem remotely.',
    icon: 'fa-video',
  },
  {
    q: 'Do you offer emergency dental care?',
    a: 'Yes. Our 24/7 emergency dental care covers tooth pain, trauma, infections, and broken teeth. Book emergency care online or call our emergency hotline.',
    icon: 'fa-truck-medical',
  },
];

export const CANCELLATION_TIMELINE = [
  {
    id: 'patient-early',
    title: 'Patient cancels 24+ hours before',
    refund: '100% refund',
    detail: 'Processed to your original payment method within 5–7 business days via Razorpay.',
    icon: 'fa-check-circle',
    color: 'emerald',
  },
  {
    id: 'patient-late',
    title: 'Patient cancels 12–24 hours before',
    refund: '50% refund',
    detail: 'Remaining 50% is retained as a cancellation fee.',
    icon: 'fa-clock',
    color: 'amber',
  },
  {
    id: 'patient-noshow',
    title: 'Under 12 hours or no-show',
    refund: 'No refund',
    detail: 'Except exceptional cases reviewed by support (medical emergency with proof).',
    icon: 'fa-ban',
    color: 'red',
  },
  {
    id: 'doctor-cancel',
    title: 'Dentist or clinic cancels',
    refund: '100% refund',
    detail: 'Automatic full refund. We will help you rebook with another verified dentist if you wish.',
    icon: 'fa-user-doctor',
    color: 'primary',
  },
  {
    id: 'home-visit',
    title: 'Home visit — dentist dispatched',
    refund: 'Up to 30% fee',
    detail: 'If you cancel after the dentist has left for your address, a travel fee may apply.',
    icon: 'fa-house-medical',
    color: 'violet',
  },
];

export const CANCELLATION_STEPS = [
  {
    step: '01',
    title: 'Find your booking ID',
    desc: 'Check your confirmation email. Also visible in Dental Patient Dashboard → Appointments.',
    icon: 'fa-hashtag',
  },
  {
    step: '02',
    title: 'Email support',
    desc: `Write to ${CONTACT_INFO.email} with your booking ID, reason, and registered mobile number.`,
    icon: 'fa-envelope',
  },
  {
    step: '03',
    title: 'Wait for confirmation',
    desc: 'Our team reviews within 24 business hours and confirms refund amount and timeline.',
    icon: 'fa-hourglass-half',
  },
  {
    step: '04',
    title: 'Receive refund',
    desc: 'Approved refunds return to your original payment method in 5–10 business days.',
    icon: 'fa-indian-rupee-sign',
  },
];

export const CONTACT_SUBJECTS = [
  'General enquiry',
  'Booking help',
  'Cancellation / refund',
  'Payment / EMI issue',
  'Insurance claim',
  'Emergency dental care',
  'Technical problem',
  'Partnership / clinic',
  'Other',
];
