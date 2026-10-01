export interface ServiceProcess {
  step: string;
  title: string;
  description: string;
}

export interface ServiceDetail {
  id: string;
  name: string;
  icon: string;
  shortDescription: string;
  fullDescription: string;
  features: string[];
  benefits: string[];
  process: ServiceProcess[];
  image: string;
  beforeAfter?: {
    beforeImage: string;
    afterImage: string;
    beforeLabel: string;
    afterLabel: string;
  };
}

export const services: ServiceDetail[] = [
  {
    id: "cardiology",
    name: "Cardiology & Vascular Health",
    icon: "Heart",
    shortDescription: "AI-driven predictive screening and advanced clinical therapeutics for cardiac health.",
    fullDescription: "At Orbitra Care, we merge deep cardiological expertise with machine-learning-driven predictive analytics. By analyzing complex heart signals and combining them with structural ultrasound data, we identify potential cardiovascular issues years before symptoms manifest. Our treatments span preventative therapy, complex valvular heart management, and vascular care.",
    features: [
      "AI-Powered Early Risk Stratification",
      "High-Resolution 4D Echocardiography",
      "Wireless Ambulatory ECG Monitoring",
      "Preventive Cardiological Regimens",
      "Advanced Hypertension Therapeutics"
    ],
    benefits: [
      "Early detection reduces acute event risks by up to 82%",
      "Non-invasive diagnostic procedures with maximum patient comfort",
      "Continuous health tracking via wearable integration support",
      "Custom medical and nutrition plans crafted by double-certified specialists"
    ],
    process: [
      {
        step: "01",
        title: "Digital Heart Mapping",
        description: "A complete, non-invasive scan aggregating ECG, pulse waveform, and genetic markers."
      },
      {
        step: "02",
        title: "Predictive Analytics Report",
        description: "Our proprietary AI engine generates a vascular age and risk matrix reviewed by our senior consultants."
      },
      {
        step: "03",
        title: "Bespoke Care Protocol",
        description: "A tailored therapeutic program combining custom medicine, cellular nutrition, and routine monitoring."
      }
    ],
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "neurology",
    name: "Neurology & Neurotechnology",
    icon: "Brain",
    shortDescription: "Advanced neurological diagnostics, cognitive therapeutics, and nerve rehabilitation.",
    fullDescription: "Our neurology clinic stands at the intersection of cognitive sciences and clinical neurology. We specialize in dealing with complex migraine disorders, sleep-wake cycles, chronic neuropathy, and early cognitive declination. Utilizing advanced EEG mapping, neural feedback systems, and specialized biological pathways, we target restorative brain health.",
    features: [
      "Quantitative EEG (qEEG) Brain Mapping",
      "Cognitive Restoration Protocols",
      "Advanced Neuro-Muscular Electromyography",
      "Biological Migraine Interception",
      "Neurodegenerative Disease Support"
    ],
    benefits: [
      "Targeted non-drug cognitive improvement strategies",
      "Precision diagnosis of nerve pain origins",
      "Personalized brain wellness index tracking",
      "Holistic coordination between sleep specialists and neuro-rehabilitation experts"
    ],
    process: [
      {
        step: "01",
        title: "Neural Function Audit",
        description: "Assessment of sensory systems, reflexes, cognitive processing speeds, and brain wave activity."
      },
      {
        step: "02",
        title: "Neuro-Regenerative Design",
        description: "Creating a protocol aiming at plastic pathways, combining specific peptides, biofeedback, and direct therapy."
      },
      {
        step: "03",
        title: "Active Neuromodulation",
        description: "Monitored therapeutic sessions to track neuro-electrical changes and clinical symptom improvement."
      }
    ],
    image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "dermatology",
    name: "Aesthetic Dermatology & Skin Science",
    icon: "Sparkles",
    shortDescription: "Targeted laser therapeutics, medical skin restoration, and aesthetic contouring.",
    fullDescription: "Our skin science wing treats both advanced dermatological diseases and luxury cosmetic restorations. Combining state-of-the-art Pico and fractional laser therapies, biological skin cell induction, and computerized micrographic scans, we provide surgical-grade results with minimal downtime.",
    features: [
      "Digital Melanoma & Mole Analysis",
      "Pico-Laser and Fractional Sub-Surface Resurfacing",
      "Biological Skin-Booster Infusions",
      "Advanced Acne Scar Matrix Reconstruction",
      "Custom Medical Grade Skincare Design"
    ],
    benefits: [
      "Visible texture and tone improvement in as little as 10 days",
      "Proactive skin cancer checks using AI comparison tools",
      "Safe, FDA-approved clinical technologies exclusively",
      "Formulations tailor-made in our specialized compound pharmacy"
    ],
    process: [
      {
        step: "01",
        title: "Spectral Skin Scan",
        description: "A multi-spectral analysis measuring hydration, pigment depth, UV damage, and vascular inflammation."
      },
      {
        step: "02",
        title: "Energy & Biologics Select",
        description: "Custom configuration of laser wavelengths and bio-infusions specifically matched to your skin type."
      },
      {
        step: "03",
        title: "Therapeutic Resurfacing",
        description: "Comfortable, monitored treatment followed by cellular growth factor application for rapid, radiant healing."
      }
    ],
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=800",
    beforeAfter: {
      beforeImage: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&q=80&w=500",
      afterImage: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=500",
      beforeLabel: "Prior to Skin Science Therapy",
      afterLabel: "2 Weeks Post Treatment"
    }
  },
  {
    id: "orthopedics",
    name: "Orthopedics & Robotic Surgery",
    icon: "Activity",
    shortDescription: "Robotic-assisted joint replacements, biomechanic mapping, and sports medicine.",
    fullDescription: "Restore effortless physical movement. Our orthopedic care covers advanced joint conservation, sports trauma treatment, and robotic-assisted knee and hip reconstruction. By analyzing pre-operative motion kinetics using 3D digital models, our surgeons ensure alignment down to fractions of a millimeter.",
    features: [
      "Robotic-Assisted Joint Replacement",
      "3D Pre-Surgical Kinematic Simulation",
      "Minimally Invasive Joint Preservation",
      "Regenerative Joint Injections (Orthobiologics)",
      "Elite Sports Physical Therapy Integration"
    ],
    benefits: [
      "Robotic precision results in up to 40% faster recovery",
      "Minimal tissue disruption leads to less post-operative pain",
      "Prosthetics customized dynamically to match patient anatomy",
      "Comprehensive care from initial diagnosis through physical rehabilitation"
    ],
    process: [
      {
        step: "01",
        title: "Kinematic Motion Capture",
        description: "Analysis of your gait, joint ranges, and load distributions under specialized sensor cameras."
      },
      {
        step: "02",
        title: "3D Virtual Modeling",
        description: "Creating a complete virtual twin of the skeletal joint structure to pre-plan every incision."
      },
      {
        step: "03",
        title: "Precision Restructuring",
        description: "Surgery performed with digital navigational arms, followed by early mobilization routines."
      }
    ],
    image: "/images/orthopedics.png"
  },
  {
    id: "dentistry",
    name: "Premium Aesthetic & Implant Dentistry",
    icon: "Smile",
    shortDescription: "Digital smile design, immediate-load implants, and biological reconstructive dentistry.",
    fullDescription: "Our dental suite delivers clinical excellence with a luxury wellness feel. Specialized in full-mouth rehabilitation, immediate dental implants, and premium porcelain veneer cosmetics. We utilize 3D facial scanning and intra-oral printing to design natural, radiant smiles customized to your facial symmetry.",
    features: [
      "3D Digital Smile Previsualization",
      "Guided Immediate-Load Implants",
      "Ultra-Thin Porcelain Veneers",
      "Biocompatible Metal-Free Reconstructions",
      "Laser-Assisted Periodontal Therapy"
    ],
    benefits: [
      "Preview your exact new smile on a screen before any work begins",
      "Surgical guides ensure implant placement is fast, accurate, and comfortable",
      "Ultra-thin cosmetic porcelain minimizes the need to shave natural teeth",
      "Advanced sedation dentistry options for an entirely stress-free visit"
    ],
    process: [
      {
        step: "01",
        title: "Intraoral 3D Scanning",
        description: "Eliminating messy molds with an instant, highly accurate digital scan of your mouth."
      },
      {
        step: "02",
        title: "Aesthetic Blueprint",
        description: "Creating your custom tooth profiles based on golden ratio proportions and facial lines."
      },
      {
        step: "03",
        title: "Micro-Architectural Build",
        description: "Bonding or placing your customized, hand-glazed restorations for a natural, lifetime smile."
      }
    ],
    image: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&q=80&w=800",
    beforeAfter: {
      beforeImage: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=500",
      afterImage: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=500",
      beforeLabel: "Pre-Treatment Cosmetic Status",
      afterLabel: "Post Digital Veneer Design"
    }
  },
  {
    id: "pediatrics",
    name: "Pediatrics & Early Growth Science",
    icon: "Baby",
    shortDescription: "Developmental health audits, immunizations, and specialized pediatric urgent care.",
    fullDescription: "Caring for your family's future. Our pediatrics division provides preventive health checks, developmental science auditing, child psychology consults, and nutritional coaching. The clinical space has been engineered to feel bright, calming, and non-threatening to children.",
    features: [
      "Developmental Milestone Assessments",
      "Childhood Allergy Screening & Therapy",
      "Painless Immunization Technologies",
      "Pediatric Nutrition & Metabolic Assessment",
      "Same-Day Pediatric Urgent Support"
    ],
    benefits: [
      "Friendly, child-focused environment designed to ease medical anxiety",
      "Comprehensive tracking of physical, cognitive, and social milestones",
      "Direct digital access to your pediatrician for urgent parent questions",
      "Integrative care involving educators, nutritionists, and psychologists"
    ],
    process: [
      {
        step: "01",
        title: "Playful Sensory Screening",
        description: "Engaging, game-like assessments that test visual, auditory, and motor coordination."
      },
      {
        step: "02",
        title: "Growth & Immune Profile",
        description: "Reviewing allergy trends, digestion, sleep cycles, and vaccination tracking."
      },
      {
        step: "03",
        title: "Family Care Blueprint",
        description: "A custom handbook covering diet adjustments, active play routines, and developmental exercises."
      }
    ],
    image: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&q=80&w=800"
  }
];
