export interface PublicCourse {
  slug: string;
  name: string;
  shortDescription: string;
  overview: string;
  duration: string;
  level: string;
  subjects: string[];
  batchOptions: string[];
  image: string;
  highlights: string[];
  curriculum: { module: string; topics: string[] }[];
  faqs: { question: string; answer: string }[];
  leadFacultySlug: string;
}

export interface PublicFaculty {
  slug: string;
  name: string;
  subject: string;
  experience: string;
  bio: string;
  photo: string;
  note?: string;
}

export interface PublicTestimonial {
  id: string;
  name: string;
  role: string;
  course: string;
  quote: string;
  rating: number;
}

export const INSTITUTE_PUBLIC_INFO = {
  name: "Ember Academy",
  tagline: "Learn. Practice. Improve. Succeed.",
  email: "admissions@emberacademy.example",
  phone: "+91 90000 00000",
  address: "123 Academic Avenue, Your City, State – 000000",
  workingHours: "Mon – Sat: 8:00 AM – 8:00 PM | Sun: 9:00 AM – 1:00 PM",
  disclaimer:
    "Sample placeholder content — replace with actual institute details before launch.",
};

export const PUBLIC_STATS = [
  { label: "Students Enrolled", value: "500+", note: "Editable sample metric" },
  { label: "Experienced Faculty", value: "18+", note: "Editable sample metric" },
  { label: "Courses Offered", value: "6", note: "Editable sample metric" },
  { label: "Years of Experience", value: "10+", note: "Editable sample metric" },
];

export const PUBLIC_COURSES: PublicCourse[] = [
  {
    slug: "jee-main-advanced",
    name: "JEE Main & Advanced",
    shortDescription:
      "Comprehensive two-year and one-year preparation for engineering entrance exams with structured problem solving.",
    overview:
      "Designed for ambitious engineering aspirants, this program builds rock-solid conceptual clarity in Physics, Chemistry, and Mathematics. Students progress from NCERT fundamentals to multi-concept JEE Advanced problems through graded practice sheets and regular mock exams.",
    duration: "1 Year / 2 Years",
    level: "Class 11, 12 & Droppers",
    subjects: ["Physics", "Chemistry", "Mathematics"],
    batchOptions: ["Morning Batch (8:00 AM – 11:30 AM)", "Evening Batch (4:00 PM – 7:30 PM)"],
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80",
    highlights: [
      "Complete Physics, Chemistry & Mathematics coverage",
      "Daily Practice Problems (DPP) with doubt clinics",
      "Weekly topic tests and full-syllabus CBT mock exams",
      "Dedicated parent-teacher progress reviews",
    ],
    curriculum: [
      {
        module: "Physics",
        topics: ["Mechanics & Rotational Motion", "Thermodynamics & Waves", "Electrostatics & Magnetism", "Optics & Modern Physics"],
      },
      {
        module: "Chemistry",
        topics: ["Physical Chemistry & Kinetics", "Organic Reaction Mechanisms", "Coordination & Block Chemistry", "Qualitative Analysis"],
      },
      {
        module: "Mathematics",
        topics: ["Algebra & Complex Numbers", "Differential & Integral Calculus", "Coordinate Geometry", "Vectors, 3D & Probability"],
      },
    ],
    faqs: [
      {
        question: "Are board exam topics covered alongside JEE?",
        answer: "Yes. The syllabus is sequenced so Class 11 and 12 board fundamentals are strengthened before moving into advanced problem solving.",
      },
      {
        question: "How often are mock tests conducted?",
        answer: "Topic-wise tests are held every week, and full-syllabus mock exams are scheduled monthly and before major exam windows.",
      },
    ],
    leadFacultySlug: "dr-meera-deshmukh",
  },
  {
    slug: "neet-ug",
    name: "NEET UG Program",
    shortDescription:
      "Focused medical entrance coaching anchored in NCERT mastery, Biology retention, and exam-tempo practice.",
    overview:
      "Our NEET UG track helps medical aspirants build accuracy and speed across Biology, Physics, and Chemistry. With line-by-line NCERT discussions, diagram workshops, and disciplined test analysis, students gain consistent confidence.",
    duration: "1 Year / 2 Years",
    level: "Class 11, 12 & Droppers",
    subjects: ["Biology", "Physics", "Chemistry"],
    batchOptions: ["Morning Batch (9:00 AM – 1:00 PM)", "Evening Batch (4:30 PM – 8:00 PM)"],
    image:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80",
    highlights: [
      "Line-by-line NCERT Biology mastery sessions",
      "Concept-first Physics tailored for medical aspirants",
      "Regular OMR-based mock tests and error analysis",
      "One-on-one mentoring and revision planners",
    ],
    curriculum: [
      {
        module: "Biology (Botany & Zoology)",
        topics: ["Cell Biology & Biomolecules", "Human & Plant Physiology", "Genetics & Biotechnology", "Ecology & Diversity"],
      },
      {
        module: "Physics",
        topics: ["Kinematics & Laws of Motion", "Current Electricity & Magnetism", "Ray & Wave Optics", "Dual Nature & Semiconductors"],
      },
      {
        module: "Chemistry",
        topics: ["Equilibrium & Electrochemistry", "Hydrocarbons & Biomolecules", "Chemical Bonding", "p-, d- & f-Block Elements"],
      },
    ],
    faqs: [
      {
        question: "Is study material included in the course?",
        answer: "Yes. Printed booklets, formula sheets, and digital PDF assignments are provided through the Ember Academy student portal.",
      },
      {
        question: "Can parents track attendance and test scores?",
        answer: "Yes. Parents receive access to the dedicated Parent Portal showing attendance calendars, marks, and announcements.",
      },
    ],
    leadFacultySlug: "prof-rameshwar-iyer",
  },
  {
    slug: "class-12-boards-pcm",
    name: "Class 12 Boards (PCM)",
    shortDescription:
      "Structured board exam mastery with derivation practice, answer-writing workshops, and pre-board tests.",
    overview:
      "This program helps Class 12 Science students excel in board examinations while maintaining strong conceptual foundations for future competitive exams.",
    duration: "10 Months",
    level: "Class 12 (PCM)",
    subjects: ["Physics", "Chemistry", "Mathematics", "English"],
    batchOptions: ["Evening Batch (5:30 PM – 8:00 PM)"],
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80",
    highlights: [
      "Complete board syllabus completion ahead of pre-boards",
      "Marking-scheme-aligned answer writing practice",
      "Sample paper drills and viva preparation",
      "Dedicated doubt-clearing hours before exams",
    ],
    curriculum: [
      { module: "Core Sciences", topics: ["Electrostatics, Optics & Modern Physics", "Solutions, Kinetics & Organic Chemistry"] },
      { module: "Mathematics", topics: ["Matrices, Calculus, Differential Equations", "Vectors, 3D Geometry & Linear Programming"] },
    ],
    faqs: [
      {
        question: "Does this batch include pre-board mock exams?",
        answer: "Yes. Three full-syllabus pre-board examinations are conducted with detailed evaluated answer sheets.",
      },
    ],
    leadFacultySlug: "prof-vikram-kulkarni",
  },
  {
    slug: "class-11-foundation",
    name: "Class 11 Foundation",
    shortDescription:
      "Smoothly bridge the gap between Class 10 and senior secondary academics with strong analytical habits.",
    overview:
      "Class 11 is a pivotal transition year. Our Foundation program develops deep subject understanding, logical thinking, and consistent study routines early on.",
    duration: "10 Months",
    level: "Class 11 Students",
    subjects: ["Physics", "Chemistry", "Mathematics", "Mental Ability"],
    batchOptions: ["Weekday Evening (4:00 PM – 7:00 PM)"],
    image:
      "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=900&q=80",
    highlights: [
      "Gentle ramp-up from Class 10 basics",
      "Interactive classroom problem-solving",
      "Monthly progress reports shared with parents",
      "Early exposure to competitive exam patterns",
    ],
    curriculum: [
      { module: "Physics & Math", topics: ["Vectors & Kinematics", "Functions, Trigonometry & Quadratics"] },
      { module: "Chemistry & Reasoning", topics: ["Atomic Structure & Periodic Properties", "Analytical & Logical Reasoning"] },
    ],
    faqs: [
      {
        question: "Is this suitable if my child has not decided between JEE and NEET?",
        answer: "Yes. The foundation builds strong core habits applicable to board exams and both competitive tracks.",
      },
    ],
    leadFacultySlug: "sneha-patwardhan",
  },
  {
    slug: "class-10-boards",
    name: "Class 10 Board Excellence",
    shortDescription:
      "Build unshakeable fundamentals in Mathematics and Science to excel in Class 10 board examinations.",
    overview:
      "Focused classroom guidance, regular unit tests, and personalized feedback help Class 10 students approach board exams with calm confidence.",
    duration: "9 Months",
    level: "Class 10 Students",
    subjects: ["Mathematics", "Physics", "Chemistry", "English"],
    batchOptions: ["Tue, Thu, Sat (4:30 PM – 7:30 PM)"],
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80",
    highlights: [
      "Step-by-step concept clarity and numerical drills",
      "Chapter-wise worksheets and board PYQs",
      "Small batch sizes for individual attention",
      "Structured pre-board revision series",
    ],
    curriculum: [
      { module: "Mathematics", topics: ["Quadratic Equations & Trigonometry", "Coordinate Geometry & Statistics"] },
      { module: "Science", topics: ["Light, Electricity & Magnetic Effects", "Chemical Reactions & Carbon Compounds"] },
    ],
    faqs: [
      {
        question: "How large are the Class 10 batches?",
        answer: "Batches are kept intentionally compact (typically 25–30 students) so faculty can track every learner.",
      },
    ],
    leadFacultySlug: "arjun-malhotra",
  },
  {
    slug: "revision-crash-course",
    name: "Fast-Track Revision & Test Series",
    shortDescription:
      "High-impact rapid revision, formula bootcamps, and full-length mock tests for final exam readiness.",
    overview:
      "Ideal for students who have completed their syllabus and want structured revision, time-management practice, and targeted doubt resolution before exams.",
    duration: "3 Months",
    level: "Class 10, 12 & Exam Aspirants",
    subjects: ["Physics", "Chemistry", "Mathematics", "Biology"],
    batchOptions: ["Weekend Intensive", "Evening Revision Batch"],
    image:
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=900&q=80",
    highlights: [
      "High-yield topic prioritization",
      "Timed mock tests with instant analytics",
      "Rapid formula sheets and revision decks",
      "Focused one-on-one doubt sessions",
    ],
    curriculum: [
      { module: "Revision Sprints", topics: ["Formula & Concept Recaps", "Previous Years' Question Analysis"] },
      { module: "Mock Exams", topics: ["Full-Syllabus Timed Papers", "Accuracy & Speed Coaching"] },
    ],
    faqs: [
      {
        question: "Can students join only for the test series?",
        answer: "Yes. Mention 'Test Series only' in the demo or inquiry form and our counselor will share available schedules.",
      },
    ],
    leadFacultySlug: "dr-meera-deshmukh",
  },
];

export const PUBLIC_FACULTY: PublicFaculty[] = [
  {
    slug: "dr-meera-deshmukh",
    name: "Dr. Meera Deshmukh",
    subject: "Physics",
    experience: "12+ Years Experience",
    bio: "Known for turning complex Physics concepts into intuitive real-world ideas with structured numerical problem-solving.",
    photo:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
    note: "Sample faculty profile — replace with verified details.",
  },
  {
    slug: "prof-vikram-kulkarni",
    name: "Prof. Vikramaditya Kulkarni",
    subject: "Mathematics",
    experience: "10+ Years Experience",
    bio: "Specializes in Calculus and Algebra with a clear, methodical approach that helps students build speed without sacrificing accuracy.",
    photo:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80",
    note: "Sample faculty profile — replace with verified details.",
  },
  {
    slug: "prof-rameshwar-iyer",
    name: "Prof. Rameshwar Iyer",
    subject: "Biology",
    experience: "14+ Years Experience",
    bio: "Focuses on visual diagram-based learning and thorough NCERT retention for medical entrance aspirants.",
    photo:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
    note: "Sample faculty profile — replace with verified details.",
  },
  {
    slug: "sneha-patwardhan",
    name: "Sneha Patwardhan",
    subject: "Physics & Foundation",
    experience: "6+ Years Experience",
    bio: "Mentors foundation-level learners to build confident analytical habits and curiosity for science.",
    photo:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80",
    note: "Sample faculty profile — replace with verified details.",
  },
  {
    slug: "arjun-malhotra",
    name: "Arjun Malhotra",
    subject: "Chemistry",
    experience: "7+ Years Experience",
    bio: "Simplifies organic mechanisms and physical chemistry numericals into memorable frameworks and practice drills.",
    photo:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
    note: "Sample faculty profile — replace with verified details.",
  },
  {
    slug: "dr-anjali-joshi",
    name: "Dr. Anjali Joshi",
    subject: "Organic Chemistry",
    experience: "9+ Years Experience",
    bio: "Guides senior students through reaction pathways, synthesis problems, and disciplined exam revision.",
    photo:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=600&q=80",
    note: "Sample faculty profile — replace with verified details.",
  },
];

export const PUBLIC_TESTIMONIALS: PublicTestimonial[] = [
  {
    id: "t1",
    name: "Aarav S.",
    role: "Student (Sample)",
    course: "JEE Main & Advanced",
    quote:
      "The weekly tests and structured doubt-solving sessions helped me understand where I was losing marks and fix my fundamentals calmly.",
    rating: 5,
  },
  {
    id: "t2",
    name: "Suresh S.",
    role: "Parent (Sample)",
    course: "Class 12 Boards & JEE",
    quote:
      "Being able to view attendance and test results clearly gives us real peace of mind. The faculty are approachable and organized.",
    rating: 5,
  },
  {
    id: "t3",
    name: "Meghna R.",
    role: "Student (Sample)",
    course: "NEET UG Program",
    quote:
      "Line-by-line NCERT discussions and concise formula sheets made revision much less overwhelming before mock exams.",
    rating: 5,
  },
];

export const PUBLIC_BENEFITS = [
  {
    title: "Experienced Faculty",
    description:
      "Learn from dedicated educators who focus on clarity, patience, and exam-ready thinking.",
    icon: "GraduationCap",
  },
  {
    title: "Structured Learning",
    description:
      "Well-sequenced syllabi, study materials, and balanced schedules that keep students on track.",
    icon: "BookOpen",
  },
  {
    title: "Personal Attention",
    description:
      "Thoughtfully sized batches ensure questions are heard and concepts are never rushed.",
    icon: "Users",
  },
  {
    title: "Regular Assessments",
    description:
      "Weekly topic quizzes and full-length mock tests build accuracy, confidence, and time management.",
    icon: "ClipboardCheck",
  },
  {
    title: "Performance Tracking",
    description:
      "Clear attendance and marks tracking keeps both students and parents informed throughout the year.",
    icon: "TrendingUp",
  },
  {
    title: "Dedicated Student Support",
    description:
      "Extra doubt-solving clinics and counseling support whenever a student needs guidance.",
    icon: "HeartHandshake",
  },
];

export const METHODOLOGY_STEPS = [
  {
    step: "01",
    title: "Understand Concepts",
    description:
      "Clear classroom instruction anchored in fundamentals before moving to complex problems.",
  },
  {
    step: "02",
    title: "Practice Questions",
    description:
      "Graded worksheets and daily practice problems reinforce retention and sharpen speed.",
  },
  {
    step: "03",
    title: "Take Regular Tests",
    description:
      "Topic tests and mock exams simulate real exam conditions and surface weak areas early.",
  },
  {
    step: "04",
    title: "Track Your Progress",
    description:
      "Review scores, attendance, and faculty feedback continuously through the student & parent portal.",
  },
];

export const INQUIRY_TYPES = [
  "Course Information",
  "Admission Inquiry",
  "Fee Structure",
  "Batch Availability",
  "Faculty Information",
  "General Inquiry",
  "Other",
];
