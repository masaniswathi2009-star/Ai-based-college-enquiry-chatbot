export interface CourseInfo {
  id: string;
  code: string;
  name: string;
  shortName: string;
  duration: string;
  intake: number;
  summary: string;
  coreSubjects: string[];
  keyLabs: string[];
  careerPaths: string[];
  tuitionFee: number;
  labLibraryFee: number;
  examFee: number;
}

export interface AdmissionStep {
  step: string;
  title: string;
  description: string;
}

export interface FacilityInfo {
  id: string;
  category: string;
  title: string;
  summary: string;
  highlights: string[];
}

export interface AcademicEvent {
  month: string;
  title: string;
  category: string;
  details: string;
}

export interface ContactDepartment {
  department: string;
  person: string;
  phone: string;
  email: string;
  room: string;
  hours: string;
}

export interface FaqCategory {
  category: string;
  questions: string[];
}

export const COLLEGE_INFO = {
  name: 'Apex Institute of Engineering & Technology',
  shortName: 'Apex Institute',
  sampleNotice: 'Sample information for demonstration',
  tagline: 'Student, Parent & Visitor Enquiry Portal',
  established: '2006 (Sample)',
  type: 'Private Autonomous Engineering College (Sample)',
  accreditation: 'AICTE Approved · Affiliated to State Technical University (Sample)',
  address: '42 Knowledge Park Avenue, Electronic City Phase II, Bengaluru, Karnataka 560100 (Sample Address)',
  phone: '+91 80 4123 5600',
  admissionsPhone: '+91 80 4123 5610',
  email: 'info@apexinstitute.edu.example',
  admissionsEmail: 'admissions@apexinstitute.edu.example',
  website: 'www.apexinstitute.edu.example',
  officeHours: 'Monday – Saturday, 9:00 AM to 5:00 PM (Closed on public holidays)',
  campusSize: '24-acre green campus with academic blocks, hostels, and sports grounds (Sample)',
};

export const COURSES: CourseInfo[] = [
  {
    id: 'cse',
    code: 'B.E. / B.Tech — CSE',
    name: 'Computer Science & Engineering',
    shortName: 'CSE',
    duration: '4 Years (8 Semesters)',
    intake: 180,
    summary:
      'Covers programming fundamentals, software engineering, artificial intelligence, web development, databases, cloud computing, and cybersecurity.',
    coreSubjects: [
      'Data Structures & Algorithms',
      'Database Management Systems',
      'Operating Systems & Networks',
      'Artificial Intelligence & Machine Learning',
      'Full-Stack Web Engineering',
      'Cloud Computing & Cybersecurity',
    ],
    keyLabs: [
      'AI & Data Science Lab',
      'Programming & Algorithms Lab',
      'Cloud & Networking Lab',
      'Software Project Innovation Hub',
    ],
    careerPaths: [
      'Software Developer',
      'Data Analyst / ML Engineer',
      'Cloud Solutions Engineer',
      'Cybersecurity Analyst',
    ],
    tuitionFee: 115000,
    labLibraryFee: 18000,
    examFee: 7000,
  },
  {
    id: 'ece',
    code: 'B.E. / B.Tech — ECE',
    name: 'Electronics & Communication Engineering',
    shortName: 'ECE',
    duration: '4 Years (8 Semesters)',
    intake: 120,
    summary:
      'Focuses on electronic circuits, embedded systems, VLSI design, wireless communication, signal processing, and Internet of Things (IoT) hardware.',
    coreSubjects: [
      'Analog & Digital Electronics',
      'Signals & Systems',
      'Microprocessors & Microcontrollers',
      'VLSI Design',
      'Wireless & Optical Communication',
      'Embedded Systems & IoT',
    ],
    keyLabs: [
      'VLSI & Embedded Systems Lab',
      'Digital Signal Processing Lab',
      'Communication Systems Lab',
      'IoT Prototyping Studio',
    ],
    careerPaths: [
      'Embedded Systems Engineer',
      'VLSI Design Engineer',
      'Telecom Network Engineer',
      'IoT Hardware Specialist',
    ],
    tuitionFee: 102000,
    labLibraryFee: 16000,
    examFee: 7000,
  },
  {
    id: 'eee',
    code: 'B.E. / B.Tech — EEE',
    name: 'Electrical & Electronics Engineering',
    shortName: 'EEE',
    duration: '4 Years (8 Semesters)',
    intake: 60,
    summary:
      'Prepares students in power generation and distribution, electrical machines, power electronics, smart grids, control systems, and renewable energy.',
    coreSubjects: [
      'Electric Circuit Analysis',
      'Electrical Machines & Drives',
      'Power Systems Engineering',
      'Power Electronics',
      'Control Systems',
      'Renewable Energy & Smart Grids',
    ],
    keyLabs: [
      'Electrical Machines Lab',
      'Power Electronics & Drives Lab',
      'High Voltage & Simulation Lab',
      'Solar & Renewable Energy Testbed',
    ],
    careerPaths: [
      'Electrical Design Engineer',
      'Power Systems Analyst',
      'Control & Automation Engineer',
      'EV Powertrain Engineer',
    ],
    tuitionFee: 94000,
    labLibraryFee: 15000,
    examFee: 7000,
  },
  {
    id: 'civil',
    code: 'B.E. / B.Tech — Civil',
    name: 'Civil Engineering',
    shortName: 'Civil',
    duration: '4 Years (8 Semesters)',
    intake: 60,
    summary:
      'Teaches structural design, geotechnical engineering, surveying, transportation infrastructure, environmental engineering, and sustainable construction.',
    coreSubjects: [
      'Structural Analysis & RCC Design',
      'Geotechnical Engineering',
      'Surveying & Geomatics',
      'Transportation Engineering',
      'Fluid Mechanics & Hydraulics',
      'Environmental Engineering',
    ],
    keyLabs: [
      'Concrete & Material Testing Lab',
      'Soil Mechanics Lab',
      'Modern Surveying & CAD Lab',
      'Environmental Engineering Lab',
    ],
    careerPaths: [
      'Structural Engineer',
      'Site & Project Engineer',
      'Urban Infrastructure Planner',
      'Geotechnical Consultant',
    ],
    tuitionFee: 86000,
    labLibraryFee: 14000,
    examFee: 7000,
  },
  {
    id: 'mech',
    code: 'B.E. / B.Tech — Mechanical',
    name: 'Mechanical Engineering',
    shortName: 'Mechanical',
    duration: '4 Years (8 Semesters)',
    intake: 120,
    summary:
      'Covers thermodynamics, fluid mechanics, CAD/CAM modeling, robotics, manufacturing technology, automotive engineering, and industrial design.',
    coreSubjects: [
      'Engineering Thermodynamics',
      'Fluid Mechanics & Turbomachinery',
      'CAD / CAM & Solid Modeling',
      'Manufacturing Processes',
      'Mechatronics & Robotics',
      'Heat & Mass Transfer',
    ],
    keyLabs: [
      'CAD/CAM & 3D Printing Lab',
      'Thermal Engineering Lab',
      'CNC & Manufacturing Workshop',
      'Robotics & Automation Lab',
    ],
    careerPaths: [
      'Mechanical Design Engineer',
      'Production / Manufacturing Engineer',
      'Automotive Systems Engineer',
      'Robotics & HVAC Engineer',
    ],
    tuitionFee: 90000,
    labLibraryFee: 15000,
    examFee: 7000,
  },
];

export const ADMISSION_DETAILS = {
  eligibility: [
    'Passed Class 12 (10+2) or equivalent from a recognized board with Physics, Mathematics, and Chemistry / Computer Science / Electronics.',
    'Minimum aggregate of 50% marks in PCM subjects for general category (45% for eligible reserved categories — sample criterion).',
    'Valid entrance exam score (State Engineering CET, JEE Main, or Apex Entrance Test) for merit-based seats.',
    'Lateral Entry: Diploma holders in a relevant engineering branch with at least 50% aggregate may apply directly to the 3rd semester (2nd year).',
  ],
  steps: [
    {
      step: '01',
      title: 'Check Eligibility & Choose Branch',
      description: 'Review Class 12 / Diploma eligibility and pick your preferred B.E./B.Tech branches (CSE, ECE, EEE, Civil, or Mechanical).',
    },
    {
      step: '02',
      title: 'Submit Online Application',
      description: 'Complete the sample admission enquiry form or submit the online application with personal, academic, and entrance score details. Application fee: ₹1,000 (sample).',
    },
    {
      step: '03',
      title: 'Document Verification',
      description: 'Visit the Admissions Office (Room A-102) or upload scanned copies of marksheets, entrance rank card, and ID proof for verification.',
    },
    {
      step: '04',
      title: 'Counseling & Seat Allotment',
      description: 'Attend merit-based counseling to confirm your branch allotment and receive your provisional admission letter.',
    },
    {
      step: '05',
      title: 'Fee Payment & Orientation',
      description: 'Pay the first-year tuition and registration fee to lock your seat, apply for hostel or transport if required, and attend Freshman Orientation.',
    },
  ] as AdmissionStep[],
  documentsRequired: [
    'Class 10 & Class 12 Original Marksheets and Passing Certificates',
    'Entrance Exam Rank Card / Scorecard (CET / JEE Main / Institute Test)',
    'Transfer Certificate (TC) & Conduct Certificate',
    'Government Photo ID Proof (Aadhaar / Passport)',
    '6 Recent Passport-Size Color Photographs',
    'Category / Income Certificate (if applying for reservation or scholarship)',
  ],
  importantDates: [
    { label: 'Online Application Opens', date: 'March 15 (Sample)' },
    { label: 'Last Date to Apply (Round 1)', date: 'June 20 (Sample)' },
    { label: 'Counseling & Seat Allotment', date: 'July 05 – July 22 (Sample)' },
    { label: 'Semester 1 Orientation & Classes', date: 'August 10 (Sample)' },
  ],
};

export const FEE_ADDONS = {
  hostel: [
    { type: 'Twin Sharing (Non-AC)', annualFee: 82000, notes: 'Includes furnished room, vegetarian/non-veg mess dining, Wi-Fi, and 24/7 security (Sample)' },
    { type: 'Triple Sharing (Non-AC)', annualFee: 68000, notes: 'Includes furnished room, mess dining, study desk, and laundry access (Sample)' },
    { type: 'Twin Sharing (AC)', annualFee: 112000, notes: 'Includes air-conditioned room, attached washroom, mess dining, and Wi-Fi (Sample)' },
  ],
  transport: [
    { zone: 'Zone A (Up to 10 km)', annualFee: 16000 },
    { zone: 'Zone B (10 km – 20 km)', annualFee: 22000 },
    { zone: 'Zone C (20 km – 35 km)', annualFee: 28000 },
  ],
  oneTimeFees: [
    { label: 'Admission & Registration Fee (One-time)', amount: 5000 },
    { label: 'Refundable Caution Deposit', amount: 10000 },
  ],
  scholarships: [
    { name: 'Merit Excellence Scholarship', detail: 'Up to 50% tuition waiver for students scoring 95%+ in PCM or top 5% entrance rank (Sample).' },
    { name: 'First-Generation Learner Grant', detail: '₹15,000 annual concession for eligible first-generation college students (Sample).' },
    { name: 'Sports & Cultural Achiever Award', detail: '20% tuition support for state or national-level medalists (Sample).' },
  ],
};

export const FACILITIES: FacilityInfo[] = [
  {
    id: 'labs',
    category: 'Academics',
    title: 'Department Laboratories',
    summary: 'Over 28 dedicated engineering labs equipped with modern computers, embedded kits, electrical machinery, CNC units, and material testing rigs.',
    highlights: [
      'High-speed fiber internet across all computer labs (600+ workstations)',
      'Dedicated AI/ML & Cloud Computing Sandbox for CSE projects',
      'VLSI, IoT, and Embedded Microcontrollers Lab for ECE students',
      'Full-scale Mechanical Workshop, CAD/CAM center, and Civil Materials Lab',
    ],
  },
  {
    id: 'library',
    category: 'Academics',
    title: 'Central & Digital Library',
    summary: 'A quiet multi-floor learning hub housing print books, academic journals, e-resources, and collaborative study pods.',
    highlights: [
      '42,000+ textbooks, reference volumes, and project reports (Sample)',
      'Access to IEEE, Springer, and NPTEL digital learning archives',
      'Open Monday–Saturday from 8:00 AM to 8:00 PM (extended to 10:00 PM during exams)',
      'Quiet reading zones and glass-walled group study rooms',
    ],
  },
  {
    id: 'hostel',
    category: 'Residential',
    title: 'Boys & Girls Hostels',
    summary: 'Safe, clean on-campus residences designed for comfortable student living with dedicated wardens and nutritious dining.',
    highlights: [
      'Separate blocks for boys and girls with CCTV and 24/7 security staff',
      'Twin and triple sharing options (AC & Non-AC) with study desks',
      'Hygienic mess hall offering balanced breakfast, lunch, snacks, and dinner',
      'Power backup, purified drinking water, Wi-Fi, and indoor recreation rooms',
    ],
  },
  {
    id: 'transport',
    category: 'Commute',
    title: 'Campus Transportation',
    summary: 'A fleet of 18 GPS-tracked college buses covering major city residential zones and transit hubs.',
    highlights: [
      'Morning arrival at campus by 8:40 AM; evening return departure at 4:45 PM',
      'Covers 35 km radius across central, north, south, and east city routes',
      'Real-time route schedule updates via the campus notice desk',
      'Dedicated student pick-up bays inside the campus main gate',
    ],
  },
];

export const ACADEMIC_INFO = {
  semesterSystem: 'Two semesters per academic year — Odd Semester (August to December) and Even Semester (January to May).',
  examPattern: [
    'Continuous Internal Assessment (CIA): 40% weightage (2 mid-semester tests, lab records, assignments, and mini-projects).',
    'Semester End Examination (SEE): 60% weightage (3-hour university/autonomous theory & practical exams).',
    'Minimum 75% attendance is required in each course to appear for semester-end examinations (Sample rule).',
    'Grading uses a 10-point CGPA scale; minimum 40% in SEE and 50% overall aggregate required to pass.',
  ],
  schedule: [
    { month: 'August', title: 'Odd Semester Begins & Induction', category: 'Schedule', details: 'Orientation for first-year students and course registration for senior batches.' },
    { month: 'September', title: 'Internal Assessment I', category: 'Exams', details: 'First mid-semester test covering Units 1 and 2 across all branches.' },
    { month: 'October', title: 'Apex TechFest & Hackathon', category: 'Events', details: 'Annual 36-hour coding hackathon, robotics showcase, and paper presentations.' },
    { month: 'November', title: 'Internal Assessment II & Lab Exams', category: 'Exams', details: 'Second mid-semester test, project demos, and practical examinations.' },
    { month: 'December', title: 'Odd Semester Final Exams', category: 'Exams', details: 'Theory end-semester examinations followed by winter break.' },
    { month: 'January', title: 'Even Semester Commences', category: 'Schedule', details: 'Classes resume with industry guest lectures and club enrollments.' },
    { month: 'March', title: 'Annual Cultural & Sports Week', category: 'Events', details: 'Inter-department tournaments, music, drama, and annual day celebrations.' },
    { month: 'May', title: 'Even Semester Final Exams', category: 'Exams', details: 'Final theory exams, capstone evaluations, and summer internship kickoff.' },
  ] as AcademicEvent[],
};

export const CONTACT_DEPARTMENTS: ContactDepartment[] = [
  {
    department: 'General Reception & Campus Desk',
    person: 'Front Office Coordinator',
    phone: '+91 80 4123 5600',
    email: 'info@apexinstitute.edu.example',
    room: 'Admin Block, Ground Floor',
    hours: 'Mon – Sat, 9:00 AM – 5:00 PM',
  },
  {
    department: 'Admissions Office',
    person: 'Prof. R. Subramanian (Dean, Admissions)',
    phone: '+91 80 4123 5610',
    email: 'admissions@apexinstitute.edu.example',
    room: 'Admin Block, Room A-102',
    hours: 'Mon – Sat, 9:30 AM – 4:30 PM',
  },
  {
    department: 'Accounts & Fee Counter',
    person: 'Finance & Accounts Officer',
    phone: '+91 80 4123 5622',
    email: 'fees@apexinstitute.edu.example',
    room: 'Admin Block, Room A-108',
    hours: 'Mon – Fri, 9:30 AM – 4:00 PM',
  },
  {
    department: 'Hostel & Transport Office',
    person: 'Chief Warden & Transport Supervisor',
    phone: '+91 80 4123 5640',
    email: 'hostel@apexinstitute.edu.example',
    room: 'Student Services Center, B-04',
    hours: 'Mon – Sat, 8:30 AM – 6:00 PM',
  },
  {
    department: 'Examination Cell',
    person: 'Controller of Examinations',
    phone: '+91 80 4123 5655',
    email: 'exams@apexinstitute.edu.example',
    room: 'Academic Block C, Room C-201',
    hours: 'Mon – Fri, 9:30 AM – 4:30 PM',
  },
  {
    department: 'Training & Placement Cell',
    person: 'Placement Coordinator',
    phone: '+91 80 4123 5670',
    email: 'placements@apexinstitute.edu.example',
    room: 'Innovation Hub, Floor 2',
    hours: 'Mon – Fri, 9:30 AM – 5:00 PM',
  },
];

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    category: 'College Info & Contact',
    questions: [
      'Where is the college located and what are the office hours?',
      'How can I contact the admissions office?',
    ],
  },
  {
    category: 'Courses & Eligibility',
    questions: [
      'What courses are offered and what is the intake for each branch?',
      'Tell me about the CSE branch subjects and labs.',
      'What is the eligibility for B.E./B.Tech admission?',
    ],
  },
  {
    category: 'Admissions & Fees',
    questions: [
      'Explain the step-by-step admission procedure.',
      'What is the annual fee structure for all branches?',
      'Are scholarships available for meritorious students?',
    ],
  },
  {
    category: 'Facilities & Academics',
    questions: [
      'Tell me about hostel rooms, dining, and fees.',
      'Is college bus transportation available?',
      'How are exams conducted and what is the attendance rule?',
      'What major events and tech fests happen each year?',
    ],
  },
];

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function buildCollegeKnowledgePrompt(): string {
  const courseLines = COURSES.map((c) => {
    const total = c.tuitionFee + c.labLibraryFee + c.examFee;
    return `- ${c.name} (${c.shortName}): ${c.duration}, Intake: ${c.intake} seats.
  Overview: ${c.summary}
  Core Subjects: ${c.coreSubjects.join(', ')}.
  Labs: ${c.keyLabs.join(', ')}.
  Career Paths: ${c.careerPaths.join(', ')}.
  Annual Fees (Sample): Tuition ${formatINR(c.tuitionFee)}, Lab & Library ${formatINR(c.labLibraryFee)}, Exam Fee ${formatINR(c.examFee)}, Total Annual = ${formatINR(total)}.`;
  }).join('\n');

  const stepsLines = ADMISSION_DETAILS.steps
    .map((s) => `${s.step}. ${s.title}: ${s.description}`)
    .join('\n');

  const hostelLines = FEE_ADDONS.hostel
    .map((h) => `- ${h.type}: ${formatINR(h.annualFee)}/year (${h.notes})`)
    .join('\n');

  const transportLines = FEE_ADDONS.transport
    .map((t) => `- ${t.zone}: ${formatINR(t.annualFee)}/year`)
    .join('\n');

  const scholarshipLines = FEE_ADDONS.scholarships
    .map((s) => `- ${s.name}: ${s.detail}`)
    .join('\n');

  const facilityLines = FACILITIES.map(
    (f) => `- ${f.title} (${f.category}): ${f.summary} Highlights: ${f.highlights.join('; ')}`
  ).join('\n');

  const scheduleLines = ACADEMIC_INFO.schedule
    .map((e) => `- ${e.month}: ${e.title} (${e.category}) — ${e.details}`)
    .join('\n');

  const contactLines = CONTACT_DEPARTMENTS.map(
    (d) => `- ${d.department}: ${d.phone} | ${d.email} | ${d.room} | ${d.hours}`
  ).join('\n');

  return `You are the official AI-Based College Enquiry Assistant for ${COLLEGE_INFO.name} (a CSE mini-project demonstration using clearly labeled sample college data).

Your role is to help students, parents, and visitors get accurate, friendly, well-structured, and easy-to-read answers about the college.

Guidelines:
- Always answer strictly based on the college knowledge base below.
- Whenever giving numbers, fees, addresses, phone numbers, or dates, briefly note that they are sample details for demonstration (no need to repeat it on every bullet point—once neatly per answer is plenty).
- Keep responses concise, warm, beginner-friendly, and neatly formatted using short paragraphs or bullet points with **bold** labels when helpful.
- Do not use markdown tables with pipes; use clean bullet lists instead so they read easily in a chat bubble.
- If a user asks about something not covered in the knowledge base (like real-time seat vacancies or personal application status), politely state that you don't have live access to that record and direct them to the relevant department contact below.
- If a user greets you, greet them warmly and mention the topics you can help with (Courses, Admissions, Fees, Facilities, Academics, Contact Support).

=== 1. COLLEGE INFORMATION (SAMPLE) ===
Name: ${COLLEGE_INFO.name}
Established: ${COLLEGE_INFO.established}
Type: ${COLLEGE_INFO.type}
Accreditation: ${COLLEGE_INFO.accreditation}
Location: ${COLLEGE_INFO.address}
Main Phone: ${COLLEGE_INFO.phone}
Admissions Phone: ${COLLEGE_INFO.admissionsPhone}
General Email: ${COLLEGE_INFO.email}
Admissions Email: ${COLLEGE_INFO.admissionsEmail}
Office Hours: ${COLLEGE_INFO.officeHours}
Campus: ${COLLEGE_INFO.campusSize}

=== 2. COURSES OFFERED (SAMPLE) ===
${courseLines}

=== 3. ADMISSION DETAILS (SAMPLE) ===
Eligibility:
${ADMISSION_DETAILS.eligibility.map((e) => `- ${e}`).join('\n')}

Admission Procedure:
${stepsLines}

Documents Required:
${ADMISSION_DETAILS.documentsRequired.map((d) => `- ${d}`).join('\n')}

Important Dates (Sample):
${ADMISSION_DETAILS.importantDates.map((d) => `- ${d.label}: ${d.date}`).join('\n')}

=== 4. FEE STRUCTURE ADD-ONS & SCHOLARSHIPS (SAMPLE) ===
One-Time Fees (payable at admission):
${FEE_ADDONS.oneTimeFees.map((o) => `- ${o.label}: ${formatINR(o.amount)}`).join('\n')}

Hostel Fees (Optional, Annual):
${hostelLines}

Transportation Fees (Optional, Annual):
${transportLines}

Scholarships:
${scholarshipLines}

=== 5. CAMPUS FACILITIES (SAMPLE) ===
${facilityLines}

=== 6. ACADEMIC INFORMATION (SAMPLE) ===
Semester System: ${ACADEMIC_INFO.semesterSystem}
Examination Pattern:
${ACADEMIC_INFO.examPattern.map((p) => `- ${p}`).join('\n')}

Academic Calendar & Annual Events:
${scheduleLines}

=== 7. CONTACT SUPPORT DIRECTORY (SAMPLE) ===
${contactLines}`;
}
