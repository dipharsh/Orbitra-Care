export interface FAQItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export const faqs: FAQItem[] = [
  {
    id: "gen-1",
    category: "General",
    question: "What is Orbitra Care and how does it differ from a regular clinic?",
    answer: "Orbitra Care is a premium, technology-integrated healthcare network. Unlike traditional clinics, we combine elite clinical practitioners with advanced AI diagnostics, digital health mapping, and custom preventative care protocols. This predictive model allows us to identify and address health concerns before they become acute issues."
  },
  {
    id: "gen-2",
    category: "General",
    question: "Do I need a referral to book a consultation at Orbitra?",
    answer: "No, Orbitra Care allows patients to book directly with any of our specialists. However, if you have a referral from another healthcare provider, you can upload it during our booking process or present it at your initial consultation."
  },
  {
    id: "gen-3",
    category: "General",
    question: "What are your opening hours?",
    answer: "Our main health campuses are open Monday through Friday from 08:00 AM to 08:00 PM, and Saturdays from 09:00 AM to 04:00 PM. Our emergency room and on-call pediatric triage are available 24/7."
  },
  {
    id: "serv-1",
    category: "Services",
    question: "How does the AI heart screening work in your Cardiology department?",
    answer: "Our AI heart screening combines clinical ECG readings and high-resolution echocardiography with neural networks trained on millions of cardiac data points. It analyzes micro-patterns in your pulse wave velocity and electrical activity, estimating arterial stiffness and flagging early structural changes that traditional assessments might miss."
  },
  {
    id: "serv-2",
    category: "Services",
    question: "Are your aesthetic skin treatments safe for sensitive skin types?",
    answer: "Absolutely. All of our dermatological treatments begin with a Spectral Skin Scan. This allows Dr. Gomez and our team to examine sub-surface melanin, vascular congestion, and skin hydration. We adjust our lasers and bio-actives precisely to your skin profile, ensuring high comfort and safety."
  },
  {
    id: "book-1",
    category: "Booking & Insurance",
    question: "What insurance providers do you partner with?",
    answer: "We partner with major premium health insurance companies, including Cigna Global, Bupa, Aetna International, Allianz, and Blue Cross Blue Shield. We recommend checking with your specific policy details or contacting our billing concierge prior to your appointment to verify coverage."
  },
  {
    id: "book-2",
    category: "Booking & Insurance",
    question: "How can I reschedule or cancel my appointment?",
    answer: "You can reschedule or cancel your appointment directly through the booking confirmation portal or by clicking the link in your confirmation email. Rescheduling is free of charge if completed at least 24 hours prior to your scheduled time."
  },
  {
    id: "tech-1",
    category: "Technology & Security",
    question: "How is my personal medical data secured?",
    answer: "We implement medical-grade, end-to-end encryption for all patient files and communication channels. Our data storage systems comply fully with HIPAA and GDPR standards. Your medical profile is never shared with third parties or insurers without your explicit authorization."
  },
  {
    id: "tech-2",
    category: "Technology & Security",
    question: "Can I sync my wearable devices with Orbitra's health database?",
    answer: "Yes, our digital health portal supports integration with major health monitors, including Apple Health, Garmin, Oura, and WHOOP. This allows your doctor to review real-world sleep, HRV, and activity trends during your routine consultations."
  }
];
