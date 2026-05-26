import { CATEGORIES } from "@/lib/constants";

const categorySlugs = CATEGORIES.map((item) => item.slug);

export const samplePosts = [
  {
    title: "JAMB Announces 2026 UTME Registration Timeline for All Candidates",
    slug: "jamb-announces-2026-utme-registration-timeline",
    excerpt:
      "JAMB has released the official registration window and guidelines for 2026 UTME candidates across Nigeria.",
    content:
      "<p>The Joint Admissions and Matriculation Board (JAMB) has released the official timeline for the 2026 Unified Tertiary Matriculation Examination (UTME) registration. Candidates are advised to begin profile creation early and verify their biometric details before registration.</p><p>The board also confirmed that mock UTME participation remains optional but recommended for first-time candidates. Accredited CBT centers are expected to display registration requirements clearly.</p><p>Candidates should use only official JAMB channels and avoid third-party agents that promise score upgrades or priority slots.</p>",
    category: categorySlugs[0],
    tags: ["JAMB", "UTME", "Registration"],
    featured: true,
    trending: true,
    views: 1520,
    coverImage:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80",
    author: "SalaSchoolGist Team",
    seoTitle: "JAMB 2026 UTME Registration Date and Requirements",
    seoDescription:
      "Full breakdown of JAMB 2026 UTME registration date, eligibility, and step-by-step requirements for candidates.",
    keywords: ["JAMB 2026", "UTME registration", "JAMB timetable"]
  },
  {
    title: "WAEC Releases Updated SSCE Timetable for Science and Art Students",
    slug: "waec-releases-updated-ssce-timetable",
    excerpt:
      "WAEC has published an updated timetable with slight adjustments to practical and language papers.",
    content:
      "<p>The West African Examinations Council (WAEC) has released an updated SSCE timetable for private and school candidates. The revised version includes adjustments for practical subjects and selected language papers.</p><p>Students are advised to download only the official PDF timetable and compare paper dates with school internal schedules.</p><p>Principals are encouraged to communicate any changes quickly to avoid missed papers.</p>",
    category: categorySlugs[1],
    tags: ["WAEC", "SSCE", "Timetable"],
    featured: true,
    trending: true,
    views: 1308,
    coverImage:
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1200&q=80",
    author: "Exam Desk",
    seoTitle: "WAEC SSCE Timetable 2026",
    seoDescription: "Latest WAEC SSCE timetable updates with key practical exam dates.",
    keywords: ["WAEC timetable", "WAEC SSCE", "WAEC exam date"]
  },
  {
    title: "NECO Result Checker Portal Reopens with Faster Access for Candidates",
    slug: "neco-result-checker-portal-reopens",
    excerpt:
      "NECO has optimized result-checking and simplified candidate verification for 2026 exam sessions.",
    content:
      "<p>NECO has reopened its official result checker portal with improved speed and user experience. Candidates can now access results using examination number and token details.</p><p>School administrators have been advised to provide accurate candidate bio-data during registration to avoid mismatch errors.</p>",
    category: categorySlugs[2],
    tags: ["NECO", "Results", "Portal"],
    featured: false,
    trending: true,
    views: 999,
    coverImage:
      "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1200&q=80",
    author: "Result Monitor",
    seoTitle: "NECO Result Checker 2026 Guide",
    seoDescription: "How to check NECO result online and fix common portal errors.",
    keywords: ["NECO result checker", "NECO portal", "NECO 2026"]
  },
  {
    title: "UNILAG Opens Post UTME Screening Portal for 2026/2027 Session",
    slug: "unilag-opens-post-utme-screening-portal-2026",
    excerpt:
      "UNILAG has opened its Post UTME portal and shared eligibility criteria for all applicants.",
    content:
      "<p>The University of Lagos (UNILAG) has opened its Post UTME screening portal for qualified candidates. Applicants must upload O'level results and verify personal records before final submission.</p><p>The portal also supports correction of minor bio-data fields before the deadline.</p>",
    category: categorySlugs[3],
    tags: ["Post UTME", "UNILAG", "Screening"],
    featured: true,
    trending: false,
    views: 810,
    coverImage:
      "https://images.unsplash.com/photo-1492538368677-f6e0afe31dcc?auto=format&fit=crop&w=1200&q=80",
    author: "Admission Desk",
    seoTitle: "UNILAG Post UTME 2026 Screening Portal",
    seoDescription: "UNILAG Post UTME requirements, eligibility, and application deadline.",
    keywords: ["UNILAG post utme", "post utme portal", "unilag admission"]
  },
  {
    title: "Federal Scholarship Board Opens Application for STEM Undergraduates",
    slug: "federal-scholarship-board-opens-stem-application",
    excerpt:
      "Eligible Nigerian undergraduates can now apply for the federal STEM scholarship support program.",
    content:
      "<p>The Federal Scholarship Board has opened applications for STEM-focused undergraduates in recognized institutions. Successful applicants receive annual tuition support and mentorship placement.</p><p>Applicants should upload transcripts and institutional recommendation letters before the deadline.</p>",
    category: categorySlugs[4],
    tags: ["Scholarships", "Federal Scholarship", "Undergraduates"],
    featured: false,
    trending: true,
    views: 1160,
    coverImage:
      "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?auto=format&fit=crop&w=1200&q=80",
    author: "Scholarship Watch",
    seoTitle: "Federal Scholarship 2026 for STEM Students",
    seoDescription: "Application guide for federal STEM scholarships in Nigerian institutions.",
    keywords: ["federal scholarship", "nigeria scholarship", "stem scholarship"]
  },
  {
    title: "ABU Zaria Releases New Academic Calendar for Undergraduate Programs",
    slug: "abu-zaria-releases-new-academic-calendar",
    excerpt:
      "ABU has published a revised session calendar covering lectures, tests, and semester breaks.",
    content:
      "<p>Ahmadu Bello University (ABU), Zaria has released a revised academic calendar for undergraduate programs. The schedule includes registration, lectures, continuous assessments, and exams.</p><p>Students are encouraged to complete course registration early to avoid portal congestion.</p>",
    category: categorySlugs[5],
    tags: ["Universities", "ABU", "Academic Calendar"],
    featured: false,
    trending: false,
    views: 652,
    coverImage:
      "https://images.unsplash.com/photo-1491841550275-ad7854e35ca6?auto=format&fit=crop&w=1200&q=80",
    author: "Campus Reporter",
    seoTitle: "ABU Zaria Academic Calendar Update",
    seoDescription: "Latest ABU academic calendar details for undergraduate students.",
    keywords: ["abu zaria", "academic calendar", "nigerian universities"]
  },
  {
    title: "YABATECH ND Admission List for 2026 is Out on School Portal",
    slug: "yabatech-nd-admission-list-2026-out",
    excerpt:
      "YABATECH has started uploading ND admission names for candidates who completed screening.",
    content:
      "<p>Yaba College of Technology (YABATECH) has begun uploading successful candidates for ND admission. Candidates can log in with application number to confirm status.</p><p>Those offered admission are advised to proceed with acceptance fee payment as instructed.</p>",
    category: categorySlugs[6],
    tags: ["Polytechnics", "YABATECH", "Admission"],
    featured: false,
    trending: true,
    views: 1044,
    coverImage:
      "https://images.unsplash.com/photo-1588072432904-843af37f03ed?auto=format&fit=crop&w=1200&q=80",
    author: "Poly Update Desk",
    seoTitle: "YABATECH ND Admission List 2026",
    seoDescription: "Check YABATECH ND admission list and next steps for successful candidates.",
    keywords: ["yabatech admission", "polytechnic admission list", "nd list"]
  },
  {
    title: "NYSC Batch A Registration Guide: Key Documents and Timelines",
    slug: "nysc-batch-a-registration-guide",
    excerpt:
      "Prospective corps members can now prepare for Batch A registration with this updated checklist.",
    content:
      "<p>The National Youth Service Corps has released a detailed checklist for Batch A mobilisation. Prospective corps members should verify personal records and upload required documents early.</p><p>Institutions are expected to submit senate lists on time to avoid deployment delays.</p>",
    category: categorySlugs[7],
    tags: ["NYSC", "Batch A", "Mobilisation"],
    featured: true,
    trending: true,
    views: 1782,
    coverImage:
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80",
    author: "NYSC Desk",
    seoTitle: "NYSC Batch A Registration 2026",
    seoDescription: "Documents and timelines for NYSC Batch A registration and mobilisation.",
    keywords: ["nysc batch a", "nysc registration", "nysc mobilisation"]
  },
  {
    title: "UI First Batch Admission List Upload Begins on JAMB CAPS",
    slug: "ui-first-batch-admission-list-upload-begins",
    excerpt:
      "University of Ibadan has started uploading admitted candidates on JAMB CAPS.",
    content:
      "<p>The University of Ibadan has begun first-batch admission uploads on JAMB CAPS. Candidates are advised to accept or reject admission promptly to secure placement.</p><p>Monitor both institutional portal and CAPS for status updates in the coming days.</p>",
    category: categorySlugs[8],
    tags: ["Admission Lists", "UI", "JAMB CAPS"],
    featured: false,
    trending: true,
    views: 1379,
    coverImage:
      "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=80",
    author: "Admission Tracker",
    seoTitle: "UI Admission List 2026 on JAMB CAPS",
    seoDescription: "UI first batch admission updates and how to accept admission on CAPS.",
    keywords: ["ui admission list", "jamb caps", "admission status"]
  },
  {
    title: "LASU School Fees Payment Window Extended for Returning Students",
    slug: "lasu-school-fees-payment-window-extended",
    excerpt:
      "LASU has extended payment deadlines to allow returning students complete clearance.",
    content:
      "<p>Lagos State University has extended the school fees payment deadline for returning students by two weeks. The extension covers portal payments and faculty-level clearance.</p><p>Students should settle outstanding fees before course registration closes.</p>",
    category: categorySlugs[5],
    tags: ["Universities", "LASU", "School Fees"],
    featured: false,
    trending: false,
    views: 430,
    coverImage:
      "https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=1200&q=80",
    author: "Campus Finance Desk",
    seoTitle: "LASU Extends School Fees Deadline",
    seoDescription: "Updated LASU school fees payment deadline and student clearance tips.",
    keywords: ["lasu school fees", "lasu deadline", "returning students"]
  },
  {
    title: "FUTO Post UTME Past Questions Guide for High Scores",
    slug: "futo-post-utme-past-questions-guide",
    excerpt:
      "Candidates can improve screening performance with a focused preparation strategy.",
    content:
      "<p>Preparing for FUTO Post UTME requires consistency and smart revision. Candidates should focus on subject combinations, time management, and current screening pattern updates.</p><p>Past questions remain useful when combined with syllabus-based study plans.</p>",
    category: categorySlugs[3],
    tags: ["Post UTME", "FUTO", "Study Guide"],
    featured: false,
    trending: false,
    views: 588,
    coverImage:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80",
    author: "Exam Prep Coach",
    seoTitle: "FUTO Post UTME Past Questions and Tips",
    seoDescription: "Best strategy for scoring high in FUTO Post UTME screening.",
    keywords: ["futo post utme", "past questions", "post utme preparation"]
  },
  {
    title: "NECO GCE Registration Form 2026: Price, Deadline, and Centers",
    slug: "neco-gce-registration-form-2026",
    excerpt:
      "Everything candidates need to know about NECO GCE registration process and accredited centers.",
    content:
      "<p>NECO has opened registration for the 2026 GCE session. Candidates should complete biometrics at accredited centers and keep transaction receipts for verification.</p><p>Registration details include subject selection, exam center availability, and correction windows.</p>",
    category: categorySlugs[2],
    tags: ["NECO", "GCE", "Registration"],
    featured: false,
    trending: false,
    views: 743,
    coverImage:
      "https://images.unsplash.com/photo-1460518451285-97b6aa326961?auto=format&fit=crop&w=1200&q=80",
    author: "NECO Coverage Desk",
    seoTitle: "NECO GCE Form 2026 Registration Details",
    seoDescription: "NECO GCE form price, registration steps, and important deadlines.",
    keywords: ["neco gce", "neco registration", "gce exam centers"]
  }
];

export const sampleComments = [
  {
    name: "Ifeoma C.",
    content: "This is very helpful. Please share when the next batch list drops too."
  },
  {
    name: "Tunde A.",
    content: "I just checked CAPS after reading this and saw my admission status. Thank you!"
  },
  {
    name: "Amina Yusuf",
    content: "Clear and direct update. Keep posting verified dates please."
  }
];
