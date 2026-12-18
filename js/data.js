window.MERIDIAN_DATA = {
  services: [
    {
      id: "primary-care",
      name: "Primary Care",
      shortDesc: "Preventive checkups, chronic care coordination, immunizations, and same-day sick visits.",
      overview: "Your first point of contact for lifelong health. Our internal and family medicine physicians coordinate annual physicals, metabolic screening, and seamless specialist referrals.",
      waitAvg: "Same-day / Next-day",
      icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/><path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"/><circle cx="20" cy="10" r="2"/></svg>`
    },
    {
      id: "cardiology",
      name: "Cardiology",
      shortDesc: "Non-invasive heart imaging, hypertension management, arrhythmia care, and preventive cardiology.",
      overview: "Comprehensive cardiovascular diagnostics including 12-lead ECG, echocardiography, stress testing, and personalized lipid and blood pressure optimization.",
      waitAvg: "2–3 days",
      icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`
    },
    {
      id: "pediatrics",
      name: "Pediatrics",
      shortDesc: "Infant wellness, developmental milestones, childhood vaccines, and adolescent medicine.",
      overview: "Warm, family-friendly pediatric care from newborn screenings through young adulthood, with dedicated weekend nurse triage and school physicals.",
      waitAvg: "Same-day sick slots",
      icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M6 21v-2a6 6 0 0 1 12 0v2"/></svg>`
    },
    {
      id: "neurology",
      name: "Neurology",
      shortDesc: "Migraine protocols, nerve conduction studies, sleep disorders, and memory care.",
      overview: "Subspecialty neurological evaluation backed by high-resolution neuroimaging and targeted headache, epilepsy, and movement disorder clinics.",
      waitAvg: "4–5 days",
      icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/></svg>`
    },
    {
      id: "orthopedics",
      name: "Orthopedics",
      shortDesc: "Sports injuries, joint preservation, spine evaluation, and integrated physical therapy.",
      overview: "Rapid musculoskeletal imaging, conservative rehabilitation plans, and minimally invasive orthopedic procedures to restore pain-free mobility.",
      waitAvg: "2–4 days",
      icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 4a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z"/><path d="M6 20a2 2 0 1 1 4 0 2 2 0 0 1-4 0Z"/><path d="M14.5 5.5 9.5 18.5"/></svg>`
    },
    {
      id: "dermatology",
      name: "Dermatology",
      shortDesc: "Skin cancer screenings, eczema & acne therapy, and teledermatology photo reviews.",
      overview: "Medical and surgical dermatology for chronic skin conditions, mole mapping, and rapid photo-assisted follow-ups via the Patient Portal.",
      waitAvg: "3–5 days",
      icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M9 12h6"/><path d="M12 9v6"/></svg>`
    },
    {
      id: "diagnostics",
      name: "Diagnostics & Lab",
      shortDesc: "Same-day blood panels, digital X-ray, ultrasound, and MRI with portal results in <24 hrs.",
      overview: "On-site phlebotomy and accredited diagnostic imaging integrated directly into your clinician dashboard with clear reference ranges.",
      waitAvg: "Walk-in (< 15 mins)",
      icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 3h6"/><path d="M10 3v6l-5 8a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-8V3"/></svg>`
    },
    {
      id: "telehealth",
      name: "Virtual Telehealth",
      shortDesc: "Encrypted HD video visits for urgent concerns, Rx renewals, and lab follow-ups.",
      overview: "Connect from home or work in minutes with board-certified Meridian clinicians, complete with electronic prescriptions sent straight to your pharmacy.",
      waitAvg: "~10 mins",
      icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="5" width="15" height="14" rx="2"/><path d="m17 10 5-3v10l-5-3Z"/></svg>`
    }
  ],

  doctors: [
    {
      id: "doc-1",
      name: "Dr. Ritesh, MD",
      initials: "RI",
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
      name: "Dr. Devansh, MD",
      initials: "DE",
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
      name: "Dr. Aaryan, MD",
      initials: "AA",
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
      name: "Dr. Aditya, MD",
      initials: "AD",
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
      name: "Dr. Piyush, MD",
      initials: "PI",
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
      id: "pediatric",
      label: "Childhood Fever or Earache",
      tier: "Same-Day Pediatrics",
      tierBadge: "badge--sky",
      wait: "Same-day slots",
      summary: "Dedicated pediatric sick slots are held open daily for ear infections, rashes, school physicals, and caregiver peace of mind.",
      checklist: [
        "24/7 pediatric nurse advice line at 1800-102-0199",
        "Gentle in-clinic strep and ear checks",
        "Emergency evaluation required for infants under 3 months with fever ≥ 100.4°F"
      ],
      recommendedSpecialty: "Pediatrics"
    }
  ],

  locations: [
    {
      id: "loc-1",
      name: "Meridian Medical Center",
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
      type: "Specialty Clinic",
      address: "Online Video & Triage Platform",
      hours: "24/7 Clinician Coverage",
      phone: "1800-102-0199",
      waitTime: "Video Wait: ~8 mins",
      badgeClass: "badge--teal"
    }
  ],

  defaultPortalState: {
    patient: {
      fullName: "Maya Lin",
      dob: "1992-05-14",
      phone: "+91 98765 43210",
      email: "",
      bloodType: "O+",
      mrn: "MH-409281",
      primaryDoctor: "Dr. Aaryan, MD",
      allergies: "None reported",
      emergencyContact: ""
    },
    vitals: {
      bp: "118/76 mmHg",
      hr: "70 bpm",
      spo2: "99%",
      temp: "98.4 °F",
      updatedAt: "15 Dec 2026"
    },
    appointments: [
      {
        id: "appt-101",
        doctorId: "doc-3",
        doctorName: "Dr. Aaryan, MD",
        specialty: "Primary Care",
        visitType: "In-Person Clinic",
        campus: "Meridian Medical Center",
        dateLabel: "18 Dec 2026",
        timeLabel: "10:30 AM",
        reason: "Annual preventive physical & lab review",
        status: "Confirmed"
      },
      {
        id: "appt-102",
        doctorId: "doc-2",
        doctorName: "Dr. Devansh, MD",
        specialty: "Dermatology",
        visitType: "Video Telehealth",
        campus: "Meridian Virtual Care Hub",
        dateLabel: "22 Dec 2026",
        timeLabel: "2:00 PM",
        reason: "Annual skin check follow-up",
        status: "Confirmed"
      }
    ],
    labs: [
      {
        id: "lab-1",
        title: "Comprehensive Metabolic & Lipid Panel",
        date: "10 Dec 2026",
        orderedBy: "Dr. Aaryan, MD",
        status: "Normal",
        note: "Excellent lipid profile and fasting glucose. Continue current nutrition and activity routine.",
        metrics: [
          { name: "Total Cholesterol", value: "168 mg/dL", range: "< 200" },
          { name: "LDL Cholesterol", value: "92 mg/dL", range: "< 100" },
          { name: "Fasting Glucose", value: "88 mg/dL", range: "70–99" },
          { name: "eGFR", value: "> 90 mL/min", range: "> 60" }
        ]
      },
      {
        id: "lab-2",
        title: "Complete Blood Count (CBC) & Vitamin D",
        date: "18 Nov 2026",
        orderedBy: "Dr. Aaryan, MD",
        status: "Borderline Low Vit D",
        note: "Hemoglobin and white blood cell counts are normal. Vitamin D is mildly low; daily 1000 IU supplement recommended.",
        metrics: [
          { name: "Hemoglobin", value: "13.4 g/dL", range: "12.0–15.5" },
          { name: "WBC", value: "6.2 K/uL", range: "4.0–10.5" },
          { name: "Platelets", value: "242 K/uL", range: "150–400" },
          { name: "Vitamin D (25-OH)", value: "26 ng/mL", range: "30–100" }
        ]
      }
    ],
    prescriptions: [
      {
        id: "rx-1",
        medication: "Vitamin D3 (Cholecalciferol)",
        dosage: "1,000 IU — 1 capsule daily with food",
        prescriber: "Dr. Aaryan, MD",
        refillsLeft: 3,
        status: "Active"
      },
      {
        id: "rx-2",
        medication: "Cetirizine Hydrochloride 10 mg",
        dosage: "1 tablet daily as needed for seasonal allergies",
        prescriber: "Dr. Aaryan, MD",
        refillsLeft: 2,
        status: "Active"
      },
      {
        id: "rx-3",
        medication: "Hydrocortisone 1% Topical Cream",
        dosage: "Apply thin layer to affected area twice daily",
        prescriber: "Dr. Devansh, MD",
        refillsLeft: 1,
        status: "Refill Requested"
      }
    ],
    messages: [
      {
        id: "msg-1",
        sender: "care",
        author: "Dr. Aaryan, MD",
        time: "11 Dec 2026 • 9:15 AM",
        text: "Hi Maya, your December lipid and metabolic labs look great! Let's review your Vitamin D level during your upcoming 18 Dec physical."
      },
      {
        id: "msg-2",
        sender: "patient",
        author: "Maya Lin",
        time: "11 Dec 2026 • 11:40 AM",
        text: "Thank you, Dr. Aaryan! Should I keep taking the 1,000 IU Vitamin D3 daily until then?"
      },
      {
        id: "msg-3",
        sender: "care",
        author: "Meridian Care Nursing Team",
        time: "11 Dec 2026 • 12:05 PM",
        text: "Yes, please continue the 1,000 IU daily with a meal. See you on the 18th!"
      }
    ]
  }
};
