// Services offered by Travia Education Consultants.
export const services = [
  {
    id: 1,
    slug: 'university-admissions-guidance',
    icon: 'fa-solid fa-graduation-cap',
    title: 'University Admissions Guidance',
    short: 'Get admitted to leading universities in China and beyond with an expert-led application strategy.',
    whoItsFor:
      'Students who know they want to study abroad but need a clear, personalised roadmap to the right university and offer.',
    includes: [
      'Personalised profile evaluation',
      'Shortlist of best-fit universities in China & abroad',
      'Deadline and intake planning',
      'Direct liaison with partner university admissions offices',
    ],
    process: [
      'Free consultation to understand your goals',
      'Profile assessment against target universities',
      'Application timeline and shortlist finalised',
      'Submission, follow-up and offer confirmation',
    ],
    outcome: 'A confirmed admission offer from a university matched to your goals and budget.',
  },
  {
    id: 2,
    slug: 'course-university-selection',
    icon: 'fa-solid fa-compass',
    title: 'Course & University Selection',
    short: 'Choose the right program and city with data-driven, unbiased recommendations.',
    whoItsFor:
      'Students unsure which course, university or country matches their grades, budget and career plans.',
    includes: [
      'Career-goal and budget mapping',
      'Comparison of programs, rankings and fees',
      'City and campus lifestyle briefing',
      'Scholarship-eligibility cross-check',
    ],
    process: [
      'Discuss career goals and preferences',
      'Compare shortlisted programs side by side',
      'Review costs, scholarships and outcomes',
      'Lock in your final choice with confidence',
    ],
    outcome: 'A confident, well-informed decision on exactly what and where to study.',
  },
  {
    id: 3,
    slug: 'application-processing-documentation',
    icon: 'fa-solid fa-file-lines',
    title: 'Application Processing & Documentation',
    short: 'Submit flawless applications with every document checked, translated and notarised on time.',
    whoItsFor:
      'Students who want zero errors and no missed deadlines across complex application paperwork.',
    includes: [
      'Document checklist and collection',
      'Statement of purpose and CV review',
      'Notarisation and translation coordination',
      'End-to-end application submission',
    ],
    process: [
      'Receive a tailored document checklist',
      'Prepare and polish every document',
      'Verify, notarise and translate as required',
      'Submit and track each application',
    ],
    outcome: 'Complete, accurate applications submitted before every deadline.',
  },
  {
    id: 4,
    slug: 'student-visa-guidance',
    icon: 'fa-solid fa-passport',
    title: 'Student Visa Guidance',
    short: 'Move through the student visa process smoothly with expert file preparation and interview prep.',
    whoItsFor:
      'Admitted students who need reliable, up-to-date guidance to secure their study visa.',
    includes: [
      'Visa document preparation and review',
      'Financial and sponsorship guidance',
      'Interview coaching where required',
      'Application tracking to decision',
    ],
    process: [
      'Confirm visa category and requirements',
      'Assemble and verify the visa file',
      'Prepare you for any interview',
      'Submit and follow the application through',
    ],
    outcome: 'A strong, complete visa application that maximises your chances of approval.',
  },
  {
    id: 5,
    slug: 'scholarship-funding-guidance',
    icon: 'fa-solid fa-hand-holding-dollar',
    title: 'Scholarship & Funding Guidance',
    short: 'Cut your study costs by targeting the scholarships you actually qualify for.',
    whoItsFor:
      'Students seeking government (CSC), provincial or university scholarships to fund their studies.',
    includes: [
      'Scholarship eligibility screening',
      'CSC & university scholarship applications',
      'Motivation letter and reference guidance',
      'Deadline tracking for each award',
    ],
    process: [
      'Screen your profile against live scholarships',
      'Build a targeted scholarship application plan',
      'Prepare and submit each application',
      'Track results and confirm funding',
    ],
    outcome: 'Reduced tuition and living costs through scholarships matched to your profile.',
  },
  {
    id: 6,
    slug: 'chinese-language-hsk-support',
    icon: 'fa-solid fa-language',
    title: 'Chinese Language (HSK) Support',
    short: 'Reach the HSK level your program requires with structured guidance and resources.',
    whoItsFor:
      'Students heading to China who need to meet HSK requirements or prepare for a language year.',
    includes: [
      'HSK level assessment and goal setting',
      'Study plan and resource recommendations',
      'Guidance on language-year programs',
      'Exam registration support',
    ],
    process: [
      'Assess your current level',
      'Set a target HSK level and timeline',
      'Follow a structured study plan',
      'Register and prepare for the exam',
    ],
    outcome: 'The HSK certification your chosen program and campus life require.',
  },
  {
    id: 7,
    slug: 'pre-departure-briefing',
    icon: 'fa-solid fa-plane-departure',
    title: 'Pre-Departure Briefing & Travel Support',
    short: 'Fly out fully prepared — bookings, packing, currency and culture all covered.',
    whoItsFor:
      'Visa-approved students getting ready to travel and settle into a new country.',
    includes: [
      'Flight and accommodation guidance',
      'Packing and documents checklist',
      'Currency, banking and SIM advice',
      'Cultural orientation briefing',
    ],
    process: [
      'Attend a personalised pre-departure briefing',
      'Finalise travel and accommodation',
      'Complete your travel checklist',
      'Depart with a clear arrival plan',
    ],
    outcome: 'A stress-free departure and a confident first week abroad.',
  },
  {
    id: 8,
    slug: 'on-arrival-in-china-support',
    icon: 'fa-solid fa-hands-holding-child',
    title: 'On-Arrival & In-China Student Support',
    short: 'Land in China with our team on the ground to help you settle, register and thrive.',
    whoItsFor:
      'Students arriving in China who want on-the-ground help settling into university life.',
    includes: [
      'Airport pickup coordination',
      'University registration assistance',
      'Residence permit and settling-in support',
      'Ongoing student welfare check-ins',
    ],
    process: [
      'Coordinate your arrival and pickup',
      'Complete campus registration',
      'Sort your residence permit and essentials',
      'Stay supported throughout your studies',
    ],
    outcome: 'A smooth arrival and a reliable local support team for your whole journey.',
  },
]

export const getService = (slug) => services.find((s) => s.slug === slug)
