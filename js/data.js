window.MERIDIAN_DATA = {
  services: [
    {
      id: "primary-care",
      name: "Primary Care",
      image: "images/svc-primary-care.jpg",
      shortDesc: "Preventive checkups, chronic care coordination, immunizations, and same-day sick visits.",
      overview: "Your first point of contact for lifelong health. Our internal and family medicine physicians coordinate annual physicals, metabolic screening, and seamless specialist referrals.",
      waitAvg: "Same-day / Next-day",
      icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/><path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"/><circle cx="20" cy="10" r="2"/></svg>`
    },
    {
      id: "cardiology",
      name: "Cardiology",
      image: "images/svc-cardiology.jpg",
      shortDesc: "Non-invasive heart imaging, hypertension management, arrhythmia care, and preventive cardiology.",
      overview: "Comprehensive cardiovascular diagnostics including 12-lead ECG, echocardiography, stress testing, and personalized lipid and blood pressure optimization.",
      waitAvg: "2–3 days",
      icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`
    },
    {
      id: "neurology",
      name: "Neurology",
      image: "images/svc-neurology.jpg",
      shortDesc: "Migraine protocols, nerve conduction studies, sleep disorders, and memory care.",
      overview: "Subspecialty neurological evaluation backed by high-resolution neuroimaging and targeted headache, epilepsy, and movement disorder clinics.",
      waitAvg: "4–5 days",
      icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/></svg>`
    },
    {
      id: "orthopedics",
      name: "Orthopedics",
      image: "images/svc-orthopedics.jpg",
      shortDesc: "Sports injuries, joint preservation, spine evaluation, and integrated physical therapy.",
      overview: "Rapid musculoskeletal imaging, conservative rehabilitation plans, and minimally invasive orthopedic procedures to restore pain-free mobility.",
      waitAvg: "2–4 days",
      icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 4a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z"/><path d="M6 20a2 2 0 1 1 4 0 2 2 0 0 1-4 0Z"/><path d="M14.5 5.5 9.5 18.5"/></svg>`
    },
    {
      id: "dermatology",
      name: "Dermatology",
      image: "images/svc-dermatology.jpg",
      shortDesc: "Skin cancer screenings, eczema & acne therapy, and teledermatology photo reviews.",
      overview: "Medical and surgical dermatology for chronic skin conditions, mole mapping, and rapid photo-assisted follow-ups via the Patient Portal.",
      waitAvg: "3–5 days",
      icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M9 12h6"/><path d="M12 9v6"/></svg>`
    }
  ],

  doctors: [
    {
      id: "doc-1",
      name: "Dr. Kabir Verma, MD",
      initials: "KV",
      image: "images/doc-1.jpg",
      accent: "sky",
      specialty: "Neurology",
      title: "Headache & Neurodiagnostics",
      rating: "4.9",
      reviews: 162,
      experience: "15 yrs",
      campus: "Meridian Medical Center",
      languages: ["English", "Hindi"],
      availability: ["This Week", "Telehealth"],
      nextSlot: "Thu, 3:00 PM",
      bio: "Leads Meridian's comprehensive migraine clinic and neurophysiology program with personalized preventive plans."
    },
    {
      id: "doc-2",
      name: "Dr. Siddharth Rao, MD",
      initials: "SR",
      image: "images/doc-2.jpg",
      accent: "rose",
      specialty: "Dermatology",
      title: "Medical & Surgical Dermatology",
      rating: "4.9",
      reviews: 274,
      experience: "9 yrs",
      campus: "Downtown Family Clinic",
      languages: ["English", "Hindi"],
      availability: ["This Week", "Telehealth"],
      nextSlot: "Tomorrow, 11:00 AM",
      bio: "Provides digital dermoscopy mole mapping, biologics for psoriasis/eczema, and rapid virtual skin consults."
    },
    {
      id: "doc-3",
      name: "Dr. Vikram Kapoor, MD",
      initials: "VK",
      image: "images/doc-3.jpg",
      accent: "teal",
      specialty: "Primary Care",
      title: "Internal & Preventive Medicine",
      rating: "4.9",
      reviews: 312,
      experience: "12 yrs",
      campus: "Meridian Medical Center",
      languages: ["English", "Hindi"],
      availability: ["Today", "Telehealth"],
      nextSlot: "Today, 10:30 AM",
      bio: "Focuses on preventive metabolic health, comprehensive wellness, and evidence-based chronic condition management."
    },
    {
      id: "doc-4",
      name: "Dr. Arjun Malhotra, MD",
      initials: "AM",
      image: "images/doc-4.jpg",
      accent: "teal",
      specialty: "Orthopedics",
      title: "Sports & Joint Specialist",
      rating: "4.8",
      reviews: 189,
      experience: "14 yrs",
      campus: "Westside Orthopedic Pavilion",
      languages: ["English", "Hindi"],
      availability: ["This Week"],
      nextSlot: "Tomorrow, 9:30 AM",
      bio: "Treats ligament injuries, shoulder impingement, and osteoarthritis using ultrasound-guided conservative care."
    },
    {
      id: "doc-5",
      name: "Dr. Rajeshwar Iyer, MD",
      initials: "RI",
      image: "images/doc-5.jpg",
      accent: "sky",
      specialty: "Cardiology",
      title: "Clinical & Preventive Cardiology",
      rating: "4.9",
      reviews: 248,
      experience: "16 yrs",
      campus: "Meridian Heart Institute",
      languages: ["English", "Hindi"],
      availability: ["Today", "This Week"],
      nextSlot: "Today, 2:15 PM",
      bio: "Specializes in non-invasive cardiac imaging, resistant hypertension, and athlete cardiovascular screening."
    }
  ],

  symptoms: [
    {
      id: "respiratory",
      label: "Fever, Cough & Flu",
      image: "images/svc-primary-care.jpg",
      tier: "Virtual Telehealth or Same-Day Primary Care",
      tierBadge: "badge--teal",
      wait: "~10–25 mins",
      summary: "Mild-to-moderate viral symptoms, sore throat, sinus pressure, or seasonal allergies are ideal for a quick video visit or walk-in swab.",
      checklist: [
        "Rapid strep, flu, and respiratory panel available at all clinics",
        "Electronic prescriptions sent straight to your pharmacy",
        "Seek Urgent/ER care if fever exceeds 103°F or breathing becomes labored"
      ],
      recommendedSpecialty: "Primary Care"
    },
    {
      id: "cardiac",
      label: "Palpitations or BP Check",
      image: "images/svc-cardiology.jpg",
      tier: "Cardiology Clinic Evaluation",
      tierBadge: "badge--sky",
      wait: "1–3 days (112 if chest pain)",
      summary: "Routine blood pressure adjustments, elevated smartwatch heart rate alerts, or cholesterol reviews can be evaluated promptly by our Cardiology team.",
      checklist: [
        "12-lead ECG and lipid testing available on-site",
        "Bring home BP cuff logs or log them in your Patient Portal",
        "Call 112 (or 108) immediately for crushing chest pressure, sweating, or shortness of breath"
      ],
      recommendedSpecialty: "Cardiology"
    },
    {
      id: "skin",
      label: "Rash, Acne or Mole Check",
      image: "images/svc-dermatology.jpg",
      tier: "Teledermatology or Clinic Visit",
      tierBadge: "badge--teal",
      wait: "1–4 days",
      summary: "New rashes, flare-ups of eczema, or suspicious skin spots can be reviewed cleanly with high-resolution dermoscopy.",
      checklist: [
        "Full-body skin screenings recommended annually",
        "Photo-assisted follow-ups supported in Portal messaging",
        "Seek immediate care if a rash spreads rapidly with facial or throat swelling"
      ],
      recommendedSpecialty: "Dermatology"
    },
    {
      id: "ortho",
      label: "Joint Pain or Sprain",
      image: "images/svc-orthopedics.jpg",
      tier: "Urgent Care or Orthopedics",
      tierBadge: "badge--amber",
      wait: "~14 mins (Urgent Care)",
      summary: "Acute ankle twists, knee swelling, or lingering back pain benefit from digital X-ray and targeted orthopedic assessment.",
      checklist: [
        "On-site X-ray and bracing at Westside Urgent Care",
        "Integrated physical therapy referrals within the Meridian network",
        "Go to Emergency Care for visible deformity or inability to bear any weight"
      ],
      recommendedSpecialty: "Orthopedics"
    },
    {
      id: "neurology",
      label: "Migraine or Nerve Symptoms",
      image: "images/svc-neurology.jpg",
      tier: "Neurology Consultation",
      tierBadge: "badge--sky",
      wait: "3–5 days (Telehealth & Clinic)",
      summary: "Recurring migraines, cluster headaches, tingling sensations, or sleep-related neurological symptoms can be evaluated by our Neurology specialist.",
      checklist: [
        "Structured headache trigger & preventive medication plans",
        "Video follow-ups available for ongoing migraine care",
        "Call 112 (or 108) immediately for sudden severe headache, slurred speech, or weakness"
      ],
      recommendedSpecialty: "Neurology"
    }
  ],

  locations: [
    {
      id: "loc-1",
      name: "Meridian Medical Center",
      image: "images/hero-clinic.jpg",
      type: "Hospital",
      address: "420 Meridian Way, North District",
      hours: "Open 24/7 (Emergency & Inpatient)",
      phone: "+91 11 4301 1000",
      waitTime: "ER Wait: ~18 mins",
      badgeClass: "badge--rose"
    },
    {
      id: "loc-2",
      name: "Westside Urgent Care & Ortho",
      image: "images/loc-urgent-care.jpg",
      type: "Urgent Care",
      address: "1180 Harbor Blvd, Suite 100",
      hours: "Daily: 7:00 AM – 10:00 PM",
      phone: "+91 11 4301 2240",
      waitTime: "Walk-in: ~14 mins",
      badgeClass: "badge--amber"
    },
    {
      id: "loc-3",
      name: "Downtown Family Clinic",
      image: "images/loc-specialty-clinic.jpg",
      type: "Specialty Clinic",
      address: "85 Market St, 3rd Floor",
      hours: "Mon–Sat: 7:30 AM – 6:30 PM",
      phone: "+91 11 4301 3390",
      waitTime: "Lab Walk-in: ~10 mins",
      badgeClass: "badge--teal"
    },
    {
      id: "loc-4",
      name: "Meridian Heart Institute",
      image: "images/svc-cardiology.jpg",
      type: "Specialty Clinic",
      address: "440 Meridian Way, Pavilion B",
      hours: "Mon–Fri: 8:00 AM – 5:30 PM",
      phone: "+91 11 4301 4100",
      waitTime: "By Appointment",
      badgeClass: "badge--sky"
    },
    {
      id: "loc-5",
      name: "Eastlake Express Urgent Care",
      image: "images/loc-urgent-care.jpg",
      type: "Urgent Care",
      address: "2910 Lakeview Ave",
      hours: "Daily: 8:00 AM – 9:00 PM",
      phone: "+91 11 4301 5520",
      waitTime: "Walk-in: ~11 mins",
      badgeClass: "badge--amber"
    },
    {
      id: "loc-6",
      name: "Meridian Virtual Care Hub",
      image: "images/svc-primary-care.jpg",
      type: "Specialty Clinic",
      address: "Online Video & Triage Platform",
      hours: "24/7 Clinician Coverage",
      phone: "1800-102-0199",
      waitTime: "Video Wait: ~8 mins",
      badgeClass: "badge--teal"
    }
  ],

  patients: [],

  defaultPortalState: {
    patient: {
      fullName: "Patient",
      dob: "",
      phone: "",
      email: "",
      bloodType: "Unknown",
      mrn: "MH-000000",
      primaryDoctor: "Dr. Vikram Kapoor, MD",
      allergies: "None reported",
      emergencyContact: ""
    },
    vitals: {
      bp: "--",
      hr: "--",
      spo2: "--",
      temp: "--",
      updatedAt: "Not logged yet"
    },
    appointments: [],
    labs: [],
    prescriptions: [],
    messages: []
  }
};
