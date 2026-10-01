export interface Review {
  id: string;
  patientName: string;
  rating: number;
  date: string;
  comment: string;
  verified: boolean;
}

export interface Doctor {
  id: string;
  name: string;
  title: string;
  specialty: string;
  departmentId: string;
  image: string;
  experience: string;
  qualification: string;
  languages: string[];
  awards: string[];
  biography: string;
  patientPhilosophy: string;
  publications: string[];
  research: string[];
  availability: {
    days: string[];
    hours: string;
  };
  rating: number;
  reviewsCount: number;
  reviews: Review[];
}

export const doctors: Doctor[] = [
  {
    id: "sarah-chen",
    name: "Dr. Sarah Chen",
    title: "Senior Consultant Cardiologist",
    specialty: "Cardiology",
    departmentId: "cardiology",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=600",
    experience: "15+ Years",
    qualification: "MD, FACC - Harvard Medical School",
    languages: ["English", "Mandarin"],
    awards: ["American Heart Association Research Award (2024)", "Top Cardiologist of the Year (2025)"],
    biography: "Dr. Sarah Chen is a board-certified cardiologist specializing in preventive cardiology, cardiovascular imaging, and valvular heart disease. She spent over a decade conducting clinical trials on heart health at Boston General Hospital before leading the cardiology wing at Orbitra Care. Her philosophy focuses on combining AI-driven diagnostic precision with compassionate, patient-centered care.",
    patientPhilosophy: "I believe that the best cardiovascular outcomes are achieved when we look past active symptoms and address vascular health at a cellular level, integrating patient lifestyles with advanced diagnostic models.",
    publications: [
      "Chen, S. et al. 'Machine Learning Signals in Arterial Wave Velocity Analytics.' Journal of American Cardiology, 2024.",
      "Chen, S. 'AI-Driven Preventive Intervention Matrices for Coronary Care.' Lancet Digital Health, 2025."
    ],
    research: [
      "Early sub-clinical plaque tracking",
      "Pulse wave signal processing",
      "Cellular endothelial restoration"
    ],
    availability: {
      days: ["Mon", "Tue", "Thu", "Fri"],
      hours: "09:00 AM - 04:00 PM",
    },
    rating: 4.9,
    reviewsCount: 142,
    reviews: [
      {
        id: "rev-1",
        patientName: "Marcus Vance",
        rating: 5,
        date: "2026-06-12",
        comment: "Dr. Chen is incredibly thorough. She utilized Orbitra's predictive heart screening and explained everything in clear, layman's terms. Best cardiological consultation I've ever had.",
        verified: true,
      },
      {
        id: "rev-2",
        patientName: "Elena Rostova",
        rating: 5,
        date: "2026-05-28",
        comment: "Outstanding doctor. Truly listens to patient concerns and designs a bespoke prevention plan rather than just handing out prescriptions.",
        verified: true,
      }
    ]
  },
  {
    id: "alexander-gray",
    name: "Dr. Alexander Gray",
    title: "Director of Neurology & Neurotechnology",
    specialty: "Neurology",
    departmentId: "neurology",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=600",
    experience: "18+ Years",
    qualification: "MD, PhD - Johns Hopkins University",
    languages: ["English", "German", "Spanish"],
    awards: ["International Neuro-Innovation Prize (2023)", "Outstanding Clinical Service Award (2024)"],
    biography: "Dr. Gray is a pioneer in clinical neurology, focusing on advanced neurological therapeutics, neurodegenerative diseases, and brain-machine interface technology. He is committed to applying cutting-edge neuroscience to help patients recover functional independence and manage complex pain profiles.",
    patientPhilosophy: "Brain longevity is not about slowing down decline, but actively stimulating neuroplasticity and synaptic growth through targeted physical and cognitive interventions.",
    publications: [
      "Gray, A. 'Quantitative EEG Trajectories in Early Cognitive Restoration.' Brain, 2023.",
      "Gray, A. & Vance, M. 'Stimulating Adult Synaptic Plasticity: Peptide and Biofeedback Synergies.' Nature Neuroscience, 2025."
    ],
    research: [
      "qEEG brain signal training",
      "Targeted neuro-peptides",
      "Sleep glymphatic clearance protocols"
    ],
    availability: {
      days: ["Mon", "Wed", "Thu"],
      hours: "10:00 AM - 05:00 PM",
    },
    rating: 4.8,
    reviewsCount: 98,
    reviews: [
      {
        id: "rev-3",
        patientName: "Jameson Lee",
        rating: 5,
        date: "2026-07-01",
        comment: "Dr. Gray diagnosed my complex migraine syndrome when no other specialist could. He is a genius in his field.",
        verified: true,
      }
    ]
  },
  {
    id: "elena-gomez",
    name: "Dr. Elena Gomez",
    title: "Chief of Aesthetic Dermatology & Skin Science",
    specialty: "Dermatology",
    departmentId: "dermatology",
    image: "/images/elena-gomez.png",
    experience: "12+ Years",
    qualification: "MD, FAAD - Stanford University School of Medicine",
    languages: ["English", "Spanish", "Portuguese"],
    awards: ["Dermatology Excellence Award (2024)", "Best Laser Therapeutics Specialist (2025)"],
    biography: "Dr. Elena Gomez specializes in advanced clinical and aesthetic dermatology, micrographic surgery, and non-surgical facial rejuvenation. She leads Orbitra's Dermatology division, combining digital skin mapping tools and targeted bio-therapeutics to treat advanced skin conditions and deliver natural aesthetic outcomes.",
    patientPhilosophy: "Skin is the external mirror of internal biology. I combine high-energy laser therapeutics with deep cellular growth factors to deliver elegant, natural skin health.",
    publications: [
      "Gomez, E. 'Multi-Spectral Sub-Surface Dermato-Scans in Melanoma Prevention.' Skin Science, 2024.",
      "Gomez, E. & Thorne, S. 'Pico-Laser and Bio-actives in Acne Scar Matrix Reconstruction.' Journal of Dermatological Surgery, 2025."
    ],
    research: [
      "Spectral skin mapping",
      "Fractional energy configurations",
      "Autologous cellular growth factors"
    ],
    availability: {
      days: ["Tue", "Wed", "Fri"],
      hours: "09:00 AM - 06:00 PM",
    },
    rating: 4.95,
    reviewsCount: 210,
    reviews: [
      {
        id: "rev-4",
        patientName: "Sophia Thorne",
        rating: 5,
        date: "2026-07-15",
        comment: "The laser resurfacing and skin regimen designed by Dr. Gomez literally changed my life. Her clinic uses state-of-the-art tech and the staff is wonderful.",
        verified: true,
      }
    ]
  },
  {
    id: "marcus-brooks",
    name: "Dr. Marcus Brooks",
    title: "Lead Orthopedic Surgeon & Sports Traumatologist",
    specialty: "Orthopedics",
    departmentId: "orthopedics",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=600",
    experience: "16+ Years",
    qualification: "MD, FAAOS - Oxford University",
    languages: ["English", "French"],
    awards: ["Elite Sports Medicine Specialist Award (2023)", "Surgical Innovation Medal (2025)"],
    biography: "Dr. Brooks specializes in minimally invasive joint replacements, robotic-assisted orthopedics, and complex athletic injuries. Having worked directly with Olympic athletes and professional teams, he brings elite sports medicine principles to everyday patients seeking pain-free movement.",
    patientPhilosophy: "Effortless movement is fundamental to quality of life. My surgical approach focuses on joint conservation first, utilizing robotic guidance for millimetric reconstruction.",
    publications: [
      "Brooks, M. 'Kinematic Gait Analysis and Robotic Alignment Indices in Knee Arthroplasty.' Bone & Joint Journal, 2024.",
      "Brooks, M. 'Minimally Invasive Preservation Protocols for Athletic Cartilage Traumas.' Sports Medicine Today, 2025."
    ],
    research: [
      "Robotic surgical precision guidance",
      "Sports kinematic simulation modeling",
      "Biocompatible arthroplasty prosthetics"
    ],
    availability: {
      days: ["Mon", "Wed", "Fri"],
      hours: "08:30 AM - 03:00 PM",
    },
    rating: 4.88,
    reviewsCount: 154,
    reviews: [
      {
        id: "rev-5",
        patientName: "Derek Johnstone",
        rating: 5,
        date: "2026-06-30",
        comment: "Did my total knee replacement. The recovery time was cut in half thanks to Dr. Brooks' robotic-assisted technique. Unbelievable care.",
        verified: true,
      }
    ]
  },
  {
    id: "aisha-rahman",
    name: "Dr. Aisha Rahman",
    title: "Senior Consultant Pediatrician & Neonatologist",
    specialty: "Pediatrics",
    departmentId: "pediatrics",
    image: "https://images.unsplash.com/photo-1591604021695-0c69b7c05981?auto=format&fit=crop&q=80&w=600",
    experience: "14+ Years",
    qualification: "MD, FAAP - Yale School of Medicine",
    languages: ["English", "Bengali", "Urdu"],
    awards: ["Child Health Advocacy Award (2024)", "Best Pediatrician Choice Award (2025)"],
    biography: "Dr. Aisha Rahman combines extensive academic clinical research with a warm, friendly bedside manner that children love. She specializes in pediatric growth monitoring, childhood allergies, and neonatal critical care, ensuring early development runs smoothly and healthily.",
    patientPhilosophy: "Every child's early developmental window is unique. My practice is designed around nurturing trust, alleviating medical fear, and optimizing immune resilience.",
    publications: [
      "Rahman, A. 'Painless Vaccination Delivery Systems and Pediatric Cortisol Indexes.' Pediatrics, 2023.",
      "Rahman, A. 'Milestone Diagnostics: Early Sensory Processing Screenings in Toddlers.' Early Child Development, 2025."
    ],
    research: [
      "Pediatric immune modeling",
      "Acoustic layout stress reductions",
      "Sensory processing development"
    ],
    availability: {
      days: ["Tue", "Thu", "Sat"],
      hours: "09:00 AM - 01:00 PM",
    },
    rating: 4.92,
    reviewsCount: 188,
    reviews: [
      {
        id: "rev-6",
        patientName: "Clara Mendonca",
        rating: 5,
        date: "2026-07-10",
        comment: "Dr. Rahman is so gentle with my toddlers. They actually look forward to visiting the doctor! She explains everything thoroughly and patient safety is her top concern.",
        verified: true,
      }
    ]
  },
  {
    id: "william-kim",
    name: "Dr. William Kim",
    title: "Chief of Dental Medicine & Implantology",
    specialty: "Dentistry",
    departmentId: "dentistry",
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=600",
    experience: "10+ Years",
    qualification: "DDS - Columbia University College of Dental Medicine",
    languages: ["English", "Korean"],
    awards: ["Implantology Excellence Award (2023)", "Esthetic Dentistry Innovator (2024)"],
    biography: "Dr. William Kim is dedicated to creating healthy, confident smiles through digital dental imaging, guided implant surgery, and premium porcelain cosmetics. He holds a deep interest in biomimetic materials, mimicking the natural structure of teeth for highly aesthetic and resilient reconstructions.",
    patientPhilosophy: "A natural, healthy smile is a masterpiece of biology and engineering. I focus on Golden Ratio symmetry and metal-free reconstructions that last a lifetime.",
    publications: [
      "Kim, W. 'Golden Ratio Previsualizations in Digital Smile Design Algorithms.' Journal of Aesthetic Dentistry, 2024.",
      "Kim, W. & Portman, N. 'Immediate-Load Titanium Dental Implants in Alveolar Restorations.' Implantology Quarterly, 2025."
    ],
    research: [
      "Guided immediate-load implants",
      "Facial Golden Ratio modeling",
      "Biomimetic restorative materials"
    ],
    availability: {
      days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
      hours: "09:00 AM - 05:00 PM",
    },
    rating: 4.91,
    reviewsCount: 225,
    reviews: [
      {
        id: "rev-7",
        patientName: "Natalie Portman",
        rating: 5,
        date: "2026-07-02",
        comment: "Excellent experience. Dr. Kim performed a dental implant procedure with absolutely zero discomfort. The digital mapping tech they use is incredible.",
        verified: true,
      }
    ]
  }
];
