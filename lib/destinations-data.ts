/* ── Types ──────────────────────────────────────────────────────── */
export type DestinationUniversity = {
  name:       string;
  initials:   string;
  color:      string;
  type:       string;
  city:       string;
  ranking?:   string;
  highlights: [string, string, string];
};

export type CostBreakdown = { item: string; range: string; note?: string };

export type Scholarship = {
  name:        string;
  amount:      string;
  provider:    string;
  eligibility: string;
};

export type StudentLifeItem = {
  emoji: string;
  title: string;
  body:  string;
};

export type AdmissionStep = {
  n:        string;
  title:    string;
  body:     string;
  duration: string;
};

export type FAQ = { q: string; a: string };

export type Destination = {
  slug:             string;
  name:             string;
  flag:             string;
  tagline:          string;
  metaDescription:  string;
  gradient:         string;
  accentClass:      string;
  stats:            { value: string; label: string }[];
  universities:     DestinationUniversity[];
  costs: {
    tuition:   string;
    living:    string;
    currency:  string;
    note:      string;
    items:     CostBreakdown[];
    estimate:  string;
  };
  scholarships:     Scholarship[];
  studentLife:      StudentLifeItem[];
  admissionSteps:   AdmissionStep[];
  faqs:             FAQ[];
};

/* ── Data ───────────────────────────────────────────────────────── */
export const DESTINATIONS: Destination[] = [

  /* ─────────────────────────── TURKEY ─────────────────────────── */
  {
    slug:    "turkey",
    name:    "Turkey",
    flag:    "🇹🇷",
    tagline: "World-class education in a country that feels like home",
    metaDescription:
      "Study in Turkey with GlobeTrek Consultants. Explore partner universities, costs ($2,000–$8,000/yr), Türkiye Bursları scholarships, halal student life, and step-by-step admission guidance for Pakistani students.",
    gradient:    "from-[#111749] to-[#8B0000]",
    accentClass: "text-red-600",
    stats: [
      { value: "200+",  label: "English Programs"     },
      { value: "$350",  label: "Avg. Monthly Living"  },
      { value: "98%",   label: "Visa Success Rate"    },
      { value: "4,000+", label: "Pakistani Students"  },
    ],
    universities: [
      {
        name:       "Istanbul University",
        initials:   "IU",
        color:      "#1B2A6B",
        type:       "State University",
        city:       "Istanbul",
        ranking:    "Top 600 QS World",
        highlights: [
          "Founded 1453 — oldest university in Turkey",
          "200+ programmes, 65,000 enrolled students",
          "Strong English-medium STEM & Business faculties",
        ],
      },
      {
        name:       "Boğaziçi University",
        initials:   "BU",
        color:      "#003087",
        type:       "State University",
        city:       "Istanbul",
        ranking:    "Top 500 QS World",
        highlights: [
          "100% English-medium instruction since 1863",
          "Highly selective — top 1% entry requirement",
          "Bosphorus campus, world-renowned research output",
        ],
      },
      {
        name:       "Middle East Technical University",
        initials:   "METU",
        color:      "#8B1A1A",
        type:       "State University",
        city:       "Ankara",
        ranking:    "Top 400 QS World",
        highlights: [
          "Premier engineering & natural sciences university",
          "Over 100 English-medium graduate programmes",
          "Largest campus in Turkey with 30,000 students",
        ],
      },
      {
        name:       "Istanbul Sabahattin Zaim University",
        initials:   "ISZ",
        color:      "#0D6B5E",
        type:       "Private University",
        city:       "Istanbul",
        highlights: [
          "Merit scholarships up to 100% for international students",
          "Strong Islamic studies, engineering, and health sciences",
          "Dedicated support office for Pakistani students",
        ],
      },
      {
        name:       "Beykent University",
        initials:   "BKT",
        color:      "#4A1B6B",
        type:       "Private University",
        city:       "Istanbul",
        highlights: [
          "25–75% scholarships widely available",
          "Architecture, engineering, and business focus",
          "Modern campus with strong international community",
        ],
      },
    ],
    costs: {
      tuition:  "$2,000 – $8,000 / year",
      living:   "$350 – $550 / month",
      currency: "USD",
      note:
        "State universities in Turkey are extremely affordable for international students. Private universities offer generous scholarships reducing effective cost by 25–100%.",
      items: [
        { item: "University Tuition",       range: "$2,000 – $8,000/yr",   note: "Private unis; state unis often free with scholarship" },
        { item: "Student Dormitory",        range: "$80 – $200/month"                                    },
        { item: "Private Apartment (shared)", range: "$150 – $350/month"                                 },
        { item: "Monthly Food & Groceries", range: "$100 – $180/month",    note: "Halal food widely available and affordable"       },
        { item: "Public Transport",         range: "$15 – $25/month",      note: "Istanbul student Istanbulkart"                    },
        { item: "Health Insurance",         range: "$200 – $400/year",     note: "Required for TRC — Genel Sağlık Sigortası"         },
        { item: "Mobile & Internet",        range: "$20 – $35/month"                                     },
        { item: "Books & Stationery",       range: "$200 – $400/year"                                    },
      ],
      estimate: "$6,000 – $11,000 / year (all-in)",
    },
    scholarships: [
      {
        name:        "Türkiye Bursları (Government Scholarship)",
        amount:      "100% tuition + $700/month stipend + accommodation + flights",
        provider:    "Turkish Government",
        eligibility: "Open to Pakistani undergrads, postgrads, and PhD students. Annual application cycle (Jan–Feb). Age limits apply.",
      },
      {
        name:        "YLSY Scholarship (Pakistan Government)",
        amount:      "Full funding for Master's & PhD — stipend + tuition + return flights",
        provider:    "Government of Pakistan (HEC)",
        eligibility: "Pakistani civil servants and academics seeking graduate studies abroad. Apply through HEC Pakistan.",
      },
      {
        name:        "University Merit Scholarship",
        amount:      "25% – 100% tuition waiver",
        provider:    "Individual Universities",
        eligibility: "Based on academic record (GPA / percentage). Most private Turkish universities offer these to international students automatically on application.",
      },
      {
        name:        "Mevlana Exchange Programme",
        amount:      "Monthly stipend + free tuition for exchange semester",
        provider:    "Turkish Council of Higher Education (YÖK)",
        eligibility: "Students currently enrolled at a partner institution. Semester-based exchange for up to 2 semesters.",
      },
    ],
    studentLife: [
      {
        emoji: "🕌",
        title: "Muslim-Majority Country",
        body:  "Turkey is a Muslim-majority nation. Friday prayers, Ramadan traditions, and Islamic culture are part of daily life, making adjustment easy for Pakistani students.",
      },
      {
        emoji: "🍖",
        title: "Halal Food Everywhere",
        body:  "Halal food is the default in Turkey — from university cafeterias to street food. Pakistani students find familiar flavors and an abundance of affordable dining options.",
      },
      {
        emoji: "🤝",
        title: "Large Pakistani Community",
        body:  "Over 4,000 Pakistani students currently study in Turkey. Active WhatsApp communities, cultural events, and senior-student networks make the transition seamless.",
      },
      {
        emoji: "🏙️",
        title: "Istanbul, Ankara & Izmir",
        body:  "Three major cities each offer distinct student experiences — Istanbul's global energy, Ankara's government-city calm, and Izmir's Mediterranean coastal lifestyle.",
      },
      {
        emoji: "🌍",
        title: "Schengen & World Travel",
        body:  "A valid Turkish student residence card (İkamet İzni) makes travel to European countries easier. Istanbul is a global hub with direct flights to 300+ destinations.",
      },
      {
        emoji: "📜",
        title: "Globally Recognised Degrees",
        body:  "Turkish degrees from state universities are recognised by Pakistan's HEC and academic bodies in 100+ countries. METU and Boğaziçi hold international accreditations.",
      },
    ],
    admissionSteps: [
      {
        n:        "01",
        title:    "Profile Assessment",
        body:     "GlobeTrek evaluates your academic record, English level, budget, and program interests. We shortlist 3–5 universities best suited to your profile.",
        duration: "1–2 days",
      },
      {
        n:        "02",
        title:    "Application Submission",
        body:     "We prepare and submit complete applications — translated documents, personal statement, academic transcripts — to all shortlisted universities simultaneously.",
        duration: "1–2 weeks",
      },
      {
        n:        "03",
        title:    "YÖK Equivalency (if required)",
        body:     "Pakistani A-Level, FSc, or Matric certificates may require YÖK (Council of Higher Education) equivalency verification. We guide you through the process.",
        duration: "2–4 weeks",
      },
      {
        n:        "04",
        title:    "Offer Letter & Enrollment",
        body:     "Once accepted, you receive your official offer letter. We assist with fee payment, enrollment confirmation, and obtaining the university acceptance documents for visa.",
        duration: "1–3 weeks",
      },
      {
        n:        "05",
        title:    "Student Visa Application",
        body:     "We prepare your complete Turkish student visa dossier for the Embassy in Islamabad or Consulate in Karachi. 98% first-attempt approval rate.",
        duration: "2–4 weeks",
      },
      {
        n:        "06",
        title:    "Arrival & TRC Registration",
        body:     "Airport pickup on arrival, 2 nights free accommodation, then TRC (İkamet İzni) registration within 30 days as required by Turkish law.",
        duration: "First 30 days",
      },
    ],
    faqs: [
      {
        q: "Do I need to know Turkish to study in Turkey?",
        a: "No. Over 200 programmes are taught entirely in English. Some universities require a basic Turkish language course in Year 1, but all major instruction is in English for enrolled international programmes.",
      },
      {
        q: "Can I work part-time while studying in Turkey?",
        a: "Yes. International students in Turkey are permitted to work part-time (up to 24 hours per week) after completing their first year of study, provided they have a valid İkamet İzni. On-campus jobs are also available.",
      },
      {
        q: "Are Pakistani university certificates recognised in Turkey?",
        a: "Yes, with a YÖK equivalency certificate. GlobeTrek handles the entire YÖK process. FSc, A-Levels, and Matric certificates are all accepted with proper equivalency — we have processed hundreds of these.",
      },
      {
        q: "What is TRC and when do I need it?",
        a: "The İkamet İzni (Temporary Residence Card / TRC) is a legal requirement for all international students in Turkey. You must apply within 30 days of first arrival. GlobeTrek starts your application within 48 hours of your landing.",
      },
      {
        q: "How much does living in Istanbul cost per month?",
        a: "A realistic monthly budget for a student in Istanbul is $350–$500, covering dormitory, food, transport, and personal expenses. Ankara and Izmir are 10–20% cheaper than Istanbul.",
      },
      {
        q: "Is it safe for Pakistani students in Turkey?",
        a: "Turkey is considered safe for international students. Major university cities have large international student populations, active campus security, and well-established Pakistani student communities that help newcomers settle in.",
      },
      {
        q: "Are Turkish degrees recognised by HEC Pakistan?",
        a: "Yes. Degrees from recognised Turkish state universities — including Istanbul University, METU, Boğaziçi, and Ankara University — are attested and recognised by HEC Pakistan for employment and further study.",
      },
    ],
  },

  /* ──────────────────────────── UK ────────────────────────────── */
  {
    slug:    "uk",
    name:    "United Kingdom",
    flag:    "🇬🇧",
    tagline: "Russell Group quality, global career recognition",
    metaDescription:
      "Study in the UK with GlobeTrek Consultants. Top universities, Chevening scholarships, Graduate Route visa (2 years work), costs, and IELTS guidance for Pakistani students.",
    gradient:    "from-[#003087] to-[#5B0000]",
    accentClass: "text-purple-700",
    stats: [
      { value: "4",      label: "Partner Universities"     },
      { value: "2 yrs",  label: "Graduate Work Visa"       },
      { value: "£16K+",  label: "Annual Tuition From"      },
      { value: "6.0",    label: "Min IELTS (most courses)" },
    ],
    universities: [
      {
        name:       "University of Manchester",
        initials:   "UoM",
        color:      "#660099",
        type:       "Russell Group",
        city:       "Manchester",
        ranking:    "Top 30 QS World",
        highlights: [
          "Russell Group — one of UK's top 10 universities",
          "25 Nobel Prize winners among staff and alumni",
          "Strong STEM, Business, and Social Science faculties",
        ],
      },
      {
        name:       "University of Leeds",
        initials:   "UL",
        color:      "#7B5EA7",
        type:       "Russell Group",
        city:       "Leeds",
        ranking:    "Top 15 UK",
        highlights: [
          "Triple-accredited Business School (AACSB, AMBA, EQUIS)",
          "International Excellence Scholarships up to £3,000",
          "Strong law, engineering, and humanities departments",
        ],
      },
      {
        name:       "Sheffield Hallam University",
        initials:   "SHU",
        color:      "#C0392B",
        type:       "Teaching University",
        city:       "Sheffield",
        highlights: [
          "Top 10 UK modern university — strong graduate employability",
          "Lower tuition fees (£16,290/yr) with high teaching quality",
          "Large international student community — 130+ nationalities",
        ],
      },
      {
        name:       "University of Bradford",
        initials:   "UB",
        color:      "#27AE60",
        type:       "Teaching University",
        city:       "Bradford",
        highlights: [
          "Vice-Chancellor Scholarships up to £5,000",
          "Strong engineering, pharmacy, and data science programmes",
          "Affordable city — lower living costs than London or Manchester",
        ],
      },
    ],
    costs: {
      tuition:  "£16,000 – £28,000 / year",
      living:   "£800 – £1,200 / month",
      currency: "GBP",
      note:
        "The UK is a premium study destination. High tuition is offset by shorter degree durations (3-year undergrad, 1-year Master's) and the Graduate Route visa giving 2 years of post-study work rights.",
      items: [
        { item: "Undergraduate Tuition",  range: "£16,000 – £22,500/yr"                              },
        { item: "Postgraduate Tuition",   range: "£17,500 – £28,000/yr"                              },
        { item: "Student Halls",          range: "£500 – £800/month",  note: "Varies significantly by city" },
        { item: "Private Flat (shared)",  range: "£400 – £700/month",  note: "Bradford & Sheffield notably cheaper" },
        { item: "Monthly Food & Grocery", range: "£150 – £250/month"                                 },
        { item: "NHS Health Surcharge",   range: "£470/year",           note: "Paid upfront with visa application" },
        { item: "Public Transport",       range: "£50 – £100/month"                                  },
        { item: "Books & Materials",      range: "£300 – £600/year"                                  },
      ],
      estimate: "£28,000 – £45,000 / year (all-in)",
    },
    scholarships: [
      {
        name:        "Chevening Scholarship",
        amount:      "Full funding: tuition + living + return flights",
        provider:    "UK Government (FCDO)",
        eligibility: "Pakistani citizens with 2+ years work experience, strong academic record, leadership potential. Apply Oct–Nov for the following academic year.",
      },
      {
        name:        "Commonwealth Scholarships",
        amount:      "Full funding for Master's and PhD students",
        provider:    "Commonwealth Scholarship Commission",
        eligibility: "Pakistani nationals with first-class degree or equivalent. Preference for development-focused subjects. Apply via HEC Pakistan.",
      },
      {
        name:        "GREAT Scholarships",
        amount:      "£10,000 off tuition for one-year postgraduate programmes",
        provider:    "British Council & UK Universities",
        eligibility: "Pakistani students applying for eligible Master's programmes at participating UK universities. Highly competitive, apply by December.",
      },
      {
        name:        "University Excellence Scholarships",
        amount:      "£2,000 – £5,000 tuition reduction",
        provider:    "Individual Universities",
        eligibility: "Automatic assessment based on academic performance. Leeds International Excellence Awards, Bradford Vice-Chancellor Scholarships, Manchester Global Futures.",
      },
    ],
    studentLife: [
      {
        emoji: "🌍",
        title: "Highly Multicultural",
        body:  "UK universities are among the world's most diverse. Manchester, Leeds, and Bradford have large South Asian communities with halal restaurants, mosques, and cultural organisations.",
      },
      {
        emoji: "🏥",
        title: "NHS Healthcare",
        body:  "All enrolled international students pay the NHS Health Surcharge (£470/year) and receive access to the NHS — GP visits, hospital care, and prescriptions are fully covered.",
      },
      {
        emoji: "💼",
        title: "Part-Time Work Rights",
        body:  "Student visas allow up to 20 hours part-time work per week during term time and full-time during holidays. Graduate Route visa gives 2 years of unrestricted work after graduation.",
      },
      {
        emoji: "📚",
        title: "World-Class Libraries & Research",
        body:  "UK universities offer unmatched academic resources — digital libraries, research databases, industry partnerships, and academic support services included in your fees.",
      },
      {
        emoji: "🕌",
        title: "Islamic Facilities",
        body:  "Major UK university cities have purpose-built mosques, Islamic societies (ISoc) on every campus, and halal-certified food options in university dining and nearby restaurants.",
      },
      {
        emoji: "✈️",
        title: "Travel Hub",
        body:  "The UK's visa gives access to travel across Europe and the wider world. Short Schengen trips are popular for students. Manchester and London airports serve 200+ destinations.",
      },
    ],
    admissionSteps: [
      {
        n:        "01",
        title:    "Choose Your Programme",
        body:     "GlobeTrek counsellors match your academic background and career goals to the right UK universities and programmes — choosing between UCAS and direct applications.",
        duration: "1–3 days",
      },
      {
        n:        "02",
        title:    "IELTS / English Proficiency",
        body:     "Most UK undergraduate programmes require IELTS 6.0–6.5; postgraduate 6.5–7.0. We advise on preparation courses and connect you with test centres.",
        duration: "4–12 weeks",
      },
      {
        n:        "03",
        title:    "Application & Personal Statement",
        body:     "We prepare your complete application package — personal statement, academic references, transcripts, and all supporting documents — reviewed by former UK admissions staff.",
        duration: "2–4 weeks",
      },
      {
        n:        "04",
        title:    "Receive Offer & Confirm",
        body:     "Upon receiving conditional or unconditional offers, we guide you through meeting conditions (e.g., final grades) and securing your official Confirmation of Acceptance for Studies (CAS).",
        duration: "2–8 weeks",
      },
      {
        n:        "05",
        title:    "Student Visa (Tier 4)",
        body:     "We prepare your complete UK Student Visa application — visa finance evidence, CAS number, tuberculosis test, biometrics at VFS Global in Karachi or Islamabad.",
        duration: "3–8 weeks",
      },
      {
        n:        "06",
        title:    "Pre-Departure & Arrival",
        body:     "GlobeTrek provides a UK pre-departure briefing covering accommodation, airport arrival, BRP collection, NHS registration, and university induction.",
        duration: "Pre-departure",
      },
    ],
    faqs: [
      {
        q: "What IELTS score do I need to study in the UK?",
        a: "Most undergraduate programmes require IELTS 6.0–6.5 overall (no band below 5.5). Postgraduate programmes typically require 6.5–7.0. Some competitive programmes require 7.0+. We check requirements for your specific course.",
      },
      {
        q: "Can I work while studying in the UK?",
        a: "Yes. UK Student Visa allows up to 20 hours part-time work per week during term time and unlimited hours during official university holidays. You can work on or off-campus at any employer.",
      },
      {
        q: "What is the Graduate Route visa?",
        a: "The Graduate Route (post-study work visa) allows you to stay in the UK for 2 years after graduation (3 years for PhD graduates) and work in any job at any salary level. This is a major advantage of UK study.",
      },
      {
        q: "Why does the UK cost more than Turkey?",
        a: "UK tuition is significantly higher, but degree duration is shorter (3-year BSc, 1-year MSc). When you factor the Graduate Route visa (2 years of UK-salary work), the long-term financial return is very strong.",
      },
      {
        q: "Is there a tuberculosis test requirement for UK visas?",
        a: "Yes. Pakistani nationals applying for a UK Student Visa must complete a tuberculosis (TB) test at an approved clinic in Islamabad or Karachi before submitting the visa application. GlobeTrek guides you through this.",
      },
      {
        q: "Are UK degrees recognised by HEC Pakistan?",
        a: "Yes. All degrees from UK universities recognised by the Quality Assurance Agency (QAA) — which includes all our partner universities — are fully attested and accepted by HEC Pakistan.",
      },
    ],
  },

  /* ──────────────────────────── MALAYSIA ──────────────────────── */
  {
    slug:    "malaysia",
    name:    "Malaysia",
    flag:    "🇲🇾",
    tagline: "Islamic-friendly, affordable, and globally accredited",
    metaDescription:
      "Study in Malaysia with GlobeTrek Consultants. Top universities like University of Malaya (UM), affordable costs ($400–$600/month), halal student life, and easy Student Pass process for Pakistani students.",
    gradient:    "from-[#0D6B5E] to-[#006400]",
    accentClass: "text-emerald-700",
    stats: [
      { value: "3",      label: "Partner Universities"     },
      { value: "$400",   label: "Avg. Monthly Living"      },
      { value: "Islamic", label: "Country Environment"    },
      { value: "Top 70", label: "UM World QS Ranking"     },
    ],
    universities: [
      {
        name:       "University of Malaya (UM)",
        initials:   "UM",
        color:      "#003087",
        type:       "National University",
        city:       "Kuala Lumpur",
        ranking:    "Top 70 QS World",
        highlights: [
          "Oldest and highest-ranked university in Malaysia",
          "Strong engineering, medicine, and business schools",
          "Fully English-medium instruction for international students",
        ],
      },
      {
        name:       "Universiti Putra Malaysia (UPM)",
        initials:   "UPM",
        color:      "#1A5276",
        type:       "National University",
        city:       "Serdang, Selangor",
        ranking:    "Top 200 QS World",
        highlights: [
          "World-class life sciences, agriculture, and veterinary programmes",
          "AACSB-accredited business school",
          "International student support office with Urdu-speaking staff",
        ],
      },
      {
        name:       "HELP University",
        initials:   "HELP",
        color:      "#0D6B5E",
        type:       "Private University",
        city:       "Kuala Lumpur",
        highlights: [
          "Affordable private university with strong international community",
          "Business, psychology, and accounting focus",
          "Twinning programmes with UK and Australian universities",
        ],
      },
    ],
    costs: {
      tuition:  "$3,000 – $8,000 / year",
      living:   "$400 – $600 / month",
      currency: "USD",
      note:
        "Malaysia offers one of the best value-for-money study experiences globally. Costs are significantly lower than UK or Canada, while degrees carry strong regional and international recognition.",
      items: [
        { item: "University Tuition",          range: "$3,000 – $8,000/yr"                                },
        { item: "On-Campus Accommodation",     range: "$100 – $200/month"                                  },
        { item: "Off-Campus Apartment (shared)", range: "$200 – $400/month"                               },
        { item: "Monthly Food & Groceries",    range: "$120 – $200/month",  note: "Halal food is the default" },
        { item: "Public Transport",            range: "$20 – $40/month"                                   },
        { item: "Student Pass (annual)",       range: "$100 – $150/year"                                  },
        { item: "Health Insurance",            range: "$150 – $300/year"                                  },
        { item: "Books & Materials",           range: "$150 – $300/year"                                  },
      ],
      estimate: "$7,000 – $14,000 / year (all-in)",
    },
    scholarships: [
      {
        name:        "MARA Scholarship",
        amount:      "Full tuition + living allowance",
        provider:    "Malaysian Government (MARA)",
        eligibility: "Primarily for Malaysian nationals but some international partnerships exist. Best pursued via bilateral Malaysia–Pakistan education agreements.",
      },
      {
        name:        "University Merit Scholarship",
        amount:      "10% – 50% tuition reduction",
        provider:    "Individual Malaysian Universities",
        eligibility: "Based on academic achievement. Available to international students at HELP, UPM, and UM. No separate application — assessed during admissions.",
      },
      {
        name:        "Malaysia International Scholarship (MIS)",
        amount:      "Full tuition + RM 1,500/month stipend + return flights",
        provider:    "Malaysian Ministry of Higher Education",
        eligibility: "Open to postgraduate applicants (Master's / PhD) from partner countries including Pakistan. Strong academic record required. Apply online via MIS portal.",
      },
      {
        name:        "HEC Need-Based Scholarship",
        amount:      "Partial tuition support for enrolled students",
        provider:    "Higher Education Commission Pakistan",
        eligibility: "Pakistani students enrolled at recognised Malaysian universities. Financial need-based. Apply through HEC Pakistan post-enrollment.",
      },
    ],
    studentLife: [
      {
        emoji: "🕌",
        title: "Islamic Country",
        body:  "Malaysia is an officially Islamic country. Mosques are present in every neighbourhood, Azan is called five times daily, and Islamic values are respected at a national level.",
      },
      {
        emoji: "🍛",
        title: "Halal Food Capital",
        body:  "Malaysia is globally renowned for its halal food culture. University canteens, shopping malls, and street food stalls offer an enormous variety of affordable halal options.",
      },
      {
        emoji: "🌴",
        title: "Tropical Climate",
        body:  "Malaysia has a warm tropical climate year-round (25–35°C). No winter clothing needed, making Malaysia one of the most comfortable transitions for Pakistani students.",
      },
      {
        emoji: "💬",
        title: "English-Friendly",
        body:  "English is widely spoken in Malaysia's urban centres and is the medium of instruction at all major universities. Pakistani students face minimal language barrier.",
      },
      {
        emoji: "✈️",
        title: "Gateway to Southeast Asia",
        body:  "Kuala Lumpur is a major aviation hub. Budget airlines connect Malaysia to Thailand, Singapore, Indonesia, and beyond — ideal for travel-loving students.",
      },
      {
        emoji: "🎓",
        title: "Globally Recognised Degrees",
        body:  "Malaysian university degrees are recognised by HEC Pakistan, UK NARIC, and international employers. Several universities offer dual degrees twinned with UK institutions.",
      },
    ],
    admissionSteps: [
      {
        n:        "01",
        title:    "Programme Selection",
        body:     "GlobeTrek counsellors shortlist programmes based on your qualifications, career goals, and budget. We confirm entry requirements and preferred intake date.",
        duration: "1–2 days",
      },
      {
        n:        "02",
        title:    "Application & Documents",
        body:     "We prepare your complete application — academic transcripts, O/A Level certificates, English proficiency, personal statement — and submit to the university.",
        duration: "1–2 weeks",
      },
      {
        n:        "03",
        title:    "Offer Letter",
        body:     "Most Malaysian universities issue conditional offer letters within 2–4 weeks. We help you meet any remaining conditions and confirm your enrollment.",
        duration: "2–4 weeks",
      },
      {
        n:        "04",
        title:    "Student Pass Application",
        body:     "The university applies to EMGS (Education Malaysia Global Services) for your Student Pass approval. GlobeTrek monitors and supports the application process.",
        duration: "4–8 weeks",
      },
      {
        n:        "05",
        title:    "Malaysian Student Visa",
        body:     "With Student Pass approval, we assist with the visa sticker application at the Malaysian High Commission in Islamabad. Required documents are prepared in full.",
        duration: "2–4 weeks",
      },
      {
        n:        "06",
        title:    "Arrival & i-KAD",
        body:     "On arrival, GlobeTrek connects you with our Malaysia student network. You complete medical screening and collect your i-KAD (student identification card) within the first week.",
        duration: "First week",
      },
    ],
    faqs: [
      {
        q: "Is Malaysia a good option compared to Turkey?",
        a: "Both are excellent. Malaysia offers a fully Islamic environment and a tropical climate, while Turkey offers European proximity and stronger scholarship opportunities. Malaysia is typically slightly more affordable for living costs and tuition is comparable.",
      },
      {
        q: "Do I need to learn the Malay language?",
        a: "No. All our partner universities in Malaysia teach in English. Learning basic Bahasa Malaysia phrases is helpful for daily life but is not a requirement for your degree or Student Pass.",
      },
      {
        q: "Can I work part-time in Malaysia as a student?",
        a: "International students in Malaysia are allowed to work up to 20 hours per week during semester breaks at approved on-campus or off-campus locations. Part-time work during term is restricted.",
      },
      {
        q: "How does the Malaysian Student Pass work?",
        a: "Your university applies on your behalf to EMGS. The Student Pass is approved before you travel and is collected at the immigration counter on arrival. GlobeTrek monitors the entire EMGS application process.",
      },
      {
        q: "Are Malaysian degrees recognised in Pakistan?",
        a: "Yes. Degrees from UM, UPM, and other recognised Malaysian universities are attested by HEC Pakistan. Many alumni continue to postgraduate studies in the UK, Australia, or USA.",
      },
      {
        q: "What are the English requirements for Malaysian universities?",
        a: "Most programmes require IELTS 5.5–6.0 or equivalent. Students from Pakistan with O-Level/A-Level English credits may be exempt. GlobeTrek confirms the exact requirement for your chosen programme.",
      },
    ],
  },

  /* ──────────────────────────── CANADA ────────────────────────── */
  {
    slug:    "canada",
    name:    "Canada",
    flag:    "🇨🇦",
    tagline: "World-class universities with a clear pathway to permanent residency",
    metaDescription:
      "Study in Canada with GlobeTrek Consultants. Top universities (UofT, UBC, McMaster), CAD costs breakdown, PGWP work visa (3 years), PR pathway, and step-by-step study permit guidance for Pakistani students.",
    gradient:    "from-[#8B0000] to-[#B8480A]",
    accentClass: "text-red-700",
    stats: [
      { value: "3",      label: "Partner Universities"    },
      { value: "3 yrs",  label: "Post-Grad Work Permit"  },
      { value: "CAD 15K+", label: "Annual Tuition From"  },
      { value: "PR",     label: "Residency Pathway"      },
    ],
    universities: [
      {
        name:       "University of Toronto",
        initials:   "UofT",
        color:      "#002A5C",
        type:       "Research University",
        city:       "Toronto, Ontario",
        ranking:    "Top 20 QS World",
        highlights: [
          "Globally ranked #1 in Canada — world-leading research",
          "Largest university in Canada with 90,000 students",
          "Exceptional programmes in STEM, law, medicine, and business",
        ],
      },
      {
        name:       "University of British Columbia",
        initials:   "UBC",
        color:      "#002145",
        type:       "Research University",
        city:       "Vancouver, British Columbia",
        ranking:    "Top 50 QS World",
        highlights: [
          "Stunning Vancouver campus — consistently ranked among world's best",
          "4 Nobel Prize alumni, world-class sustainability research",
          "Strong engineering, computer science, and business programmes",
        ],
      },
      {
        name:       "McMaster University",
        initials:   "McM",
        color:      "#7A003C",
        type:       "Research University",
        city:       "Hamilton, Ontario",
        ranking:    "Top 200 QS World",
        highlights: [
          "World-renowned for medical research and health sciences",
          "More affordable than Toronto — lower city living costs",
          "Strong engineering and business faculties with co-op options",
        ],
      },
    ],
    costs: {
      tuition:  "CAD 15,000 – 35,000 / year",
      living:   "CAD 1,200 – 1,800 / month",
      currency: "CAD",
      note:
        "Canada is among the more expensive study destinations, but the Graduate Work Permit (up to 3 years) and PR pathway substantially improve the long-term return on investment.",
      items: [
        { item: "Undergraduate Tuition",   range: "CAD 15,000 – 30,000/yr"                                  },
        { item: "Postgraduate Tuition",    range: "CAD 18,000 – 35,000/yr"                                  },
        { item: "On-Campus Residence",     range: "CAD 700 – 1,200/month"                                   },
        { item: "Off-Campus Apartment",    range: "CAD 800 – 1,500/month", note: "Varies heavily by city"   },
        { item: "Monthly Food & Groceries", range: "CAD 300 – 500/month"                                    },
        { item: "Public Transport",        range: "CAD 80 – 150/month"                                      },
        { item: "Health Insurance",        range: "CAD 600 – 900/year",   note: "Provincial coverage varies" },
        { item: "Books & Materials",       range: "CAD 500 – 1,000/year"                                    },
      ],
      estimate: "CAD 35,000 – 60,000 / year (all-in)",
    },
    scholarships: [
      {
        name:        "Vanier Canada Graduate Scholarships",
        amount:      "CAD 50,000/year for 3 years",
        provider:    "Government of Canada",
        eligibility: "Doctoral-level students at Canadian universities. World-class academic record required. Highly competitive — nominated by universities.",
      },
      {
        name:        "University of Toronto International Scholarship",
        amount:      "CAD 5,000 – 50,000 (varies by programme)",
        provider:    "University of Toronto",
        eligibility: "International students with exceptional academic records. Several streams available — merit, departmental, and need-based.",
      },
      {
        name:        "UBC International Major Entrance Scholarship",
        amount:      "CAD 40,000 over 4 years (CAD 10,000/yr)",
        provider:    "University of British Columbia",
        eligibility: "High-achieving international undergrads entering Year 1. GPA equivalent to 95%+ required. Apply through UBC admissions — automatic consideration.",
      },
      {
        name:        "Ontario Graduate Scholarship (OGS)",
        amount:      "CAD 15,000/year",
        provider:    "Province of Ontario",
        eligibility: "International graduate students (Master's or PhD) enrolled at Ontario universities including UofT and McMaster. Apply through your home department.",
      },
    ],
    studentLife: [
      {
        emoji: "🌍",
        title: "Extremely Multicultural",
        body:  "Canada is one of the world's most diverse nations. Toronto is among the most multicultural cities on earth — Pakistani communities, halal restaurants, and mosques are well-established.",
      },
      {
        emoji: "🛂",
        title: "Post-Grad Work Permit (PGWP)",
        body:  "After graduation, international students can apply for a PGWP valid for up to 3 years. This allows you to work for any Canadian employer and build points for Permanent Residency (PR).",
      },
      {
        emoji: "❄️",
        title: "Four Distinct Seasons",
        body:  "Canadian winters (Nov–Feb) can reach -20°C in cities like Toronto and Vancouver. Students must budget for winter clothing. Summers (Jul–Aug) are warm and beautiful.",
      },
      {
        emoji: "🏥",
        title: "Provincial Healthcare",
        body:  "International students in provinces like Ontario and BC can access provincial health insurance (OHIP, MSP) after a waiting period, covering most basic medical services.",
      },
      {
        emoji: "🕌",
        title: "Muslim Community",
        body:  "Major Canadian cities have thriving Muslim communities. Islamic centres, halal food markets, and Islamic student societies are active on most campuses.",
      },
      {
        emoji: "🎯",
        title: "Pathway to PR",
        body:  "Studying in Canada is one of the strongest pathways to Permanent Residency. Canadian Experience Class (CEC) under Express Entry rewards Canadian work and study experience.",
      },
    ],
    admissionSteps: [
      {
        n:        "01",
        title:    "Programme & University Selection",
        body:     "GlobeTrek counsellors identify the right Canadian programme based on your academics, IELTS score, budget, and immigration goals (PGWP eligibility requires a DLI-designated institution).",
        duration: "1–3 days",
      },
      {
        n:        "02",
        title:    "IELTS / English Proficiency",
        body:     "Canadian universities typically require IELTS 6.5 (undergrad) or 7.0 (postgrad). We advise on preparation and connect you with test centres in Pakistan.",
        duration: "4–12 weeks",
      },
      {
        n:        "03",
        title:    "Application & Documents",
        body:     "We prepare your complete application — transcript equivalency (WES if required), personal statement, reference letters, and supporting documents.",
        duration: "2–4 weeks",
      },
      {
        n:        "04",
        title:    "Offer Letter & Enrollment",
        body:     "Upon receiving your official offer letter from a Designated Learning Institution (DLI), we confirm your enrollment and prepare study permit documents.",
        duration: "4–8 weeks",
      },
      {
        n:        "05",
        title:    "Study Permit Application",
        body:     "We prepare your complete Canadian Study Permit application — financial documents, acceptance letter, biometrics at VFS Global in Pakistan — and submit online or at the visa office.",
        duration: "4–12 weeks",
      },
      {
        n:        "06",
        title:    "Arrival & Social Insurance Number",
        body:     "On arrival, GlobeTrek guides you through port of entry procedures, collecting your study permit, and applying for your SIN (Social Insurance Number) for part-time work.",
        duration: "First 2 weeks",
      },
    ],
    faqs: [
      {
        q: "What is the Post-Graduation Work Permit (PGWP)?",
        a: "The PGWP allows graduates of Canadian DLI universities to work in Canada for a period equal to the length of their study programme (up to 3 years). It is an open work permit — any employer, any field.",
      },
      {
        q: "Can studying in Canada lead to Permanent Residency?",
        a: "Yes. Canadian work experience gained on the PGWP earns CRS points under Express Entry's Canadian Experience Class (CEC). Many Pakistani graduates apply for PR after 1–2 years of Canadian work experience.",
      },
      {
        q: "What is WES evaluation and do I need it?",
        a: "WES (World Education Services) is a credential evaluation service that converts your Pakistani academic records to Canadian equivalents. It is required by many Canadian universities for undergraduate and graduate admissions.",
      },
      {
        q: "Can I work while studying in Canada?",
        a: "Yes. Study permits allow up to 20 hours part-time work per week during academic sessions and full-time during scheduled breaks. Many universities also offer co-op placements as part of the programme.",
      },
      {
        q: "How long does the Canadian Study Permit take?",
        a: "Processing times vary — typically 4–12 weeks. GlobeTrek advises applying at least 3–4 months before your programme start date. We monitor your application status and respond to any IRCC requests.",
      },
      {
        q: "Is Canada more expensive than the UK?",
        a: "Tuition is comparable to the UK, but the Canadian dollar is weaker, making daily living somewhat more affordable in CAD terms. The key difference is Canada's 3-year PGWP vs UK's 2-year Graduate Route.",
      },
    ],
  },

  /* ──────────────────────────── EUROPE ────────────────────────── */
  {
    slug:    "europe",
    name:    "Europe",
    flag:    "🇪🇺",
    tagline: "Affordable excellence across Germany, Austria, Czech Republic & Poland",
    metaDescription:
      "Study in Europe with GlobeTrek Consultants. Germany (near-free tuition), Vienna, Prague, and Kraków universities — costs, Erasmus scholarships, Schengen travel, and admission guidance for Pakistani students.",
    gradient:    "from-[#003087] to-[#1B4B6B]",
    accentClass: "text-blue-700",
    stats: [
      { value: "€0",     label: "Tuition in Germany"      },
      { value: "€600",   label: "Avg. Monthly Living"     },
      { value: "26",     label: "Schengen Countries"      },
      { value: "4",      label: "Countries Covered"       },
    ],
    universities: [
      {
        name:       "University of Vienna",
        initials:   "UniWien",
        color:      "#003087",
        type:       "Research University",
        city:       "Vienna, Austria",
        ranking:    "Top 200 QS World",
        highlights: [
          "Founded 1365 — one of Europe's oldest and most prestigious universities",
          "150+ English-medium Master's and PhD programmes",
          "Vienna ranks #1 globally for quality of living",
        ],
      },
      {
        name:       "Charles University Prague",
        initials:   "CU",
        color:      "#8B1A1A",
        type:       "Research University",
        city:       "Prague, Czech Republic",
        ranking:    "Top 300 QS World",
        highlights: [
          "Founded 1348 — oldest university in Central Europe",
          "Czech Republic fully funds select international students",
          "Prague is one of Europe's most affordable student cities",
        ],
      },
      {
        name:       "Jagiellonian University",
        initials:   "JU",
        color:      "#1A5276",
        type:       "Research University",
        city:       "Kraków, Poland",
        ranking:    "Top 400 QS World",
        highlights: [
          "Second oldest university in Central Europe (founded 1364)",
          "Full English-medium programmes in medicine, law, and social sciences",
          "Kraków — low living costs, vibrant student culture, UNESCO heritage city",
        ],
      },
      {
        name:       "RWTH Aachen University",
        initials:   "RWTH",
        color:      "#2C3E50",
        type:       "Technical University",
        city:       "Aachen, Germany",
        ranking:    "Top 100 QS World",
        highlights: [
          "Germany's top technical university — near-free tuition (€300/semester admin fee)",
          "World-leading engineering and STEM research",
          "Strong industry partnerships with Siemens, BMW, and Bayer",
        ],
      },
    ],
    costs: {
      tuition:  "€0 – €8,000 / year",
      living:   "€600 – €900 / month",
      currency: "EUR",
      note:
        "Europe's biggest value proposition: Germany's public universities charge nearly zero tuition (€150–€350/semester admin fees). Czech and Polish universities are extremely affordable at €2,000–€5,000/yr, making Europe the most cost-effective developed-world study destination.",
      items: [
        { item: "Tuition – Germany (public)",    range: "€150 – €350/semester", note: "Admin fee only — no tuition"  },
        { item: "Tuition – Austria",             range: "€750 – €1,500/semester"                                    },
        { item: "Tuition – Czech Republic",      range: "€2,000 – $6,000/yr",  note: "In English-medium programmes" },
        { item: "Tuition – Poland",              range: "€2,000 – €4,000/yr"                                        },
        { item: "Student Halls",                 range: "€150 – €350/month"                                         },
        { item: "Private Apartment (shared)",    range: "€300 – €600/month",   note: "Vienna is pricier; Kraków cheapest" },
        { item: "Monthly Food & Groceries",      range: "€150 – €250/month"                                         },
        { item: "Public Transport",              range: "€20 – €50/month",     note: "Student transit passes available" },
        { item: "Health Insurance",              range: "€80 – €150/month"                                          },
      ],
      estimate: "€9,000 – €20,000 / year (all-in, varies by country)",
    },
    scholarships: [
      {
        name:        "DAAD Scholarship (Germany)",
        amount:      "€934/month (Master's) or €1,200/month (PhD) + travel allowance",
        provider:    "German Academic Exchange Service (DAAD)",
        eligibility: "Pakistani students applying to German universities. Above-average academic record + 2+ years work experience for some streams. Apply 12 months in advance via DAAD Portal.",
      },
      {
        name:        "Erasmus+ Programme",
        amount:      "€500 – €1,000/month grant during exchange period",
        provider:    "European Union",
        eligibility: "Students enrolled at Erasmus-partner universities. Semester or full-year exchange. Available to students who gain admission to a European partner institution.",
      },
      {
        name:        "Austrian Government Scholarship (OeAD)",
        amount:      "€1,050/month stipend + research allowance",
        provider:    "Austrian Government (OeAD)",
        eligibility: "Pakistani PhD and postdoctoral researchers. Very competitive — strong publication record required. Apply via OeAD portal.",
      },
      {
        name:        "Polish Government Scholarship",
        amount:      "PLN 1,250/month stipend + free tuition",
        provider:    "Polish National Agency for Academic Exchange (NAWA)",
        eligibility: "International students admitted to Polish universities under bilateral agreements. Pakistan has an active agreement with Poland. Apply through NAWA online portal.",
      },
    ],
    studentLife: [
      {
        emoji: "🏰",
        title: "Rich History & Culture",
        body:  "Europe offers some of the world's most beautiful historic cities — Vienna's imperial palaces, Prague's medieval centre, and Kraków's old town. Living history every day.",
      },
      {
        emoji: "✈️",
        title: "Schengen Freedom",
        body:  "A valid European student visa within the Schengen Area gives access to travel across 26 countries. Weekend trips to Paris, Berlin, Rome, or Budapest are easily affordable.",
      },
      {
        emoji: "💶",
        title: "Exceptionally Affordable",
        body:  "Germany, Czech Republic, and Poland offer world-class education at a fraction of UK or US costs. German public universities charge only administrative fees — no tuition.",
      },
      {
        emoji: "🌍",
        title: "Diverse International Community",
        body:  "European universities attract students from 150+ countries. Strong international student support offices, English-speaking environments, and active student unions.",
      },
      {
        emoji: "💼",
        title: "Work Rights",
        body:  "EU-area students can work part-time (typically 20 hrs/week) during studies. Post-study work visas vary by country: Germany offers 18 months job-seeker visa after graduation.",
      },
      {
        emoji: "🕌",
        title: "Growing Muslim Community",
        body:  "European cities have established Muslim communities, mosques, and halal food options. Vienna, Berlin, and Prague all have active Islamic centres and halal restaurants.",
      },
    ],
    admissionSteps: [
      {
        n:        "01",
        title:    "Country & Programme Selection",
        body:     "GlobeTrek helps you choose your destination (Germany / Austria / Czech Republic / Poland) based on your language ability, budget, and target programme. English-medium availability varies by country.",
        duration: "2–3 days",
      },
      {
        n:        "02",
        title:    "Language Requirements",
        body:     "Many German undergraduate programmes require German language (B2–C1). English programmes are widely available at Master's level. Austrian and Czech English-medium Master's often require IELTS 6.0–6.5.",
        duration: "Ongoing preparation",
      },
      {
        n:        "03",
        title:    "Application & APS Certificate",
        body:     "Pakistani students applying to German universities must obtain an APS (Academic Evaluation Centre) certificate verifying their Pakistani academic credentials. We guide through the entire APS process.",
        duration: "4–8 weeks",
      },
      {
        n:        "04",
        title:    "University Application",
        body:     "We prepare your application — motivation letter, academic transcripts, language certificates, and CV — and submit to the target university. Uni-assist portal is used for many German universities.",
        duration: "2–3 weeks",
      },
      {
        n:        "05",
        title:    "National Visa Application",
        body:     "European national visas for study are applied for at the respective embassy (German, Austrian, Czech, or Polish) in Islamabad. We prepare complete documentation.",
        duration: "4–12 weeks",
      },
      {
        n:        "06",
        title:    "Arrival & Residence Registration",
        body:     "On arrival, you must register your address at the local Anmeldeamt (Germany) or equivalent authority within 1–2 weeks. GlobeTrek's network connects you with senior students to help with registration.",
        duration: "First 2 weeks",
      },
    ],
    faqs: [
      {
        q: "Is it true that German public universities are free?",
        a: "Yes. Public universities in most German states charge no tuition — only a semester admin fee of €150–€350, which often includes a public transport pass. The exceptions are Baden-Württemberg (€1,500/semester for non-EU students) and some private institutions.",
      },
      {
        q: "Do I need to learn German to study in Europe?",
        a: "Not necessarily. Most English-medium programmes in Europe are at the Master's level. For undergraduate study in Germany, B2-level German is typically required. Austria, Czech Republic, and Poland have growing English undergraduate programmes.",
      },
      {
        q: "What is the APS certificate and do I need it for Germany?",
        a: "Yes. Pakistani students must obtain an APS (Academic Evaluation Centre) certificate verifying the authenticity of their Pakistani academic documents. It is mandatory for German university applications and takes 4–8 weeks. GlobeTrek guides you through the process.",
      },
      {
        q: "Can I travel across Europe on a student visa?",
        a: "Yes. A valid Schengen residence permit / student visa issued by a Schengen country allows entry to all 26 Schengen area countries without border checks — ideal for weekend travel across Europe.",
      },
      {
        q: "Can I work in Germany while studying?",
        a: "Yes. International students in Germany can work 120 full days or 240 half-days per year. After graduation, Germany offers an 18-month residence permit to look for a job matching your degree — one of the best post-study work arrangements in Europe.",
      },
      {
        q: "Are European degrees recognised by HEC Pakistan?",
        a: "Yes. Degrees from recognised German, Austrian, Czech, and Polish universities — including all our partner institutions — are attested and recognised by HEC Pakistan. DAAD and EU Erasmus programmes carry strong global credibility.",
      },
    ],
  },
];

export function getDestination(slug: string): Destination | undefined {
  return DESTINATIONS.find(d => d.slug === slug);
}
