import campusImg from '../assets/images/campus-china.jpg'
import scholarshipImg from '../assets/images/scholarship.jpg'
import languageImg from '../assets/images/language.jpg'
import visaImg from '../assets/images/visa.jpg'
import chinaImg from '../assets/images/china.jpg'
import classroomImg from '../assets/images/classroom.jpg'

export const insightTopics = [
  'All',
  'Study in China',
  'Scholarships',
  'Visa',
  'Language',
  'General',
]

// Guides & articles.
export const insights = [
  {
    slug: 'how-to-apply-to-chinese-universities',
    title: 'How to Apply to Chinese Universities: A Step-by-Step Guide',
    topic: 'Study in China',
    excerpt:
      'From choosing a university to submitting a winning application, here is exactly how Pakistani students get admitted to top Chinese universities.',
    cover: campusImg,
    author: 'Travia Admissions Team',
    date: 'March 12, 2025',
    readTime: '6 min read',
    body: [
      { type: 'p', text: 'China has become one of the most popular study destinations for Pakistani students, thanks to world-class universities, affordable tuition and generous scholarships. But the application process can feel overwhelming if you do not know where to start. Here is a clear, step-by-step guide.' },
      { type: 'h', text: '1. Choose the right university and program' },
      { type: 'p', text: 'Start by matching your academic background, budget and career goals to the right program. English-medium options are widely available for MBBS, engineering, business and computer science. Our counsellors shortlist best-fit universities based on your profile.' },
      { type: 'h', text: '2. Prepare your documents' },
      { type: 'p', text: 'Most universities require your passport, academic transcripts and certificates, a study plan, passport-size photographs and a physical examination record. Some also request a police clearance certificate. Accuracy and translation matter here.' },
      { type: 'h', text: '3. Submit before the deadline' },
      { type: 'p', text: 'China has two main intakes — Spring (March) and Autumn (September). Applying early improves both your admission and your scholarship chances. We track every deadline for you.' },
      { type: 'h', text: '4. Accept your offer and apply for your visa' },
      { type: 'p', text: 'Once you receive your admission letter and JW202 form, you can apply for your X visa. With our Shanghai team on the ground, we support you all the way to arrival and registration.' },
    ],
  },
  {
    slug: 'understanding-csc-scholarships',
    title: 'Understanding CSC Scholarships: Who Qualifies and How to Apply',
    topic: 'Scholarships',
    excerpt:
      'The Chinese Government Scholarship (CSC) can cover tuition, accommodation and a monthly stipend. Here is how to give yourself the best shot.',
    cover: scholarshipImg,
    author: 'Travia Scholarship Desk',
    date: 'March 5, 2025',
    readTime: '5 min read',
    body: [
      { type: 'p', text: 'The China Scholarship Council (CSC) offers one of the most generous funding packages available to international students. Understanding how it works is the first step to securing it.' },
      { type: 'h', text: 'What the CSC scholarship covers' },
      { type: 'p', text: 'Depending on the type, the CSC scholarship can cover full or partial tuition, on-campus accommodation, comprehensive medical insurance and a monthly living stipend.' },
      { type: 'h', text: 'Who qualifies' },
      { type: 'p', text: 'Applicants must be non-Chinese nationals in good health, meet the academic and age requirements for their target degree level, and maintain strong grades. A compelling study plan and references strengthen your case.' },
      { type: 'h', text: 'How to apply' },
      { type: 'p', text: 'You can apply through a university (Type A) or via the embassy or a partner channel. Preparing a strong study plan, securing supervisor support where relevant, and submitting well before the deadline are critical. We guide students through each route.' },
    ],
  },
  {
    slug: 'hsk-levels-explained',
    title: 'HSK Levels Explained: Which One Does Your Program Need?',
    topic: 'Language',
    excerpt:
      'HSK 1 to HSK 6 — what each level means, and how much Chinese you actually need for your degree in China.',
    cover: languageImg,
    author: 'Travia Language Support',
    date: 'February 24, 2025',
    readTime: '4 min read',
    body: [
      { type: 'p', text: 'The HSK (Hanyu Shuiping Kaoshi) is the standardised test of Chinese language proficiency. Knowing which level you need saves you time and money.' },
      { type: 'h', text: 'The six HSK levels' },
      { type: 'ul', items: [
        'HSK 1–2: Basic everyday phrases and simple communication.',
        'HSK 3–4: Comfortable daily conversation and study of general subjects.',
        'HSK 5–6: Advanced fluency needed for Chinese-taught degrees and professional settings.',
      ] },
      { type: 'h', text: 'How much Chinese do you actually need?' },
      { type: 'p', text: 'For English-medium programs, you often need little to no Chinese to be admitted — though basic HSK helps daily life. For Chinese-taught degrees, universities typically require HSK 4 to HSK 6.' },
      { type: 'h', text: 'Preparing for the HSK' },
      { type: 'p', text: 'A structured study plan and, where needed, a language year in China can quickly get you to the required level. We assess where you are and map the fastest route to your target.' },
    ],
  },
  {
    slug: 'student-visa-documents-checklist',
    title: 'Student Visa Documents Checklist: Get It Right the First Time',
    topic: 'Visa',
    excerpt:
      'Missing or incorrect paperwork is the number-one cause of visa delays. Use this checklist to submit a complete file.',
    cover: visaImg,
    author: 'Travia Visa Desk',
    date: 'February 15, 2025',
    readTime: '5 min read',
    body: [
      { type: 'p', text: 'A complete, accurate visa file is the fastest path to approval. Requirements vary by country, but here is what you will generally need for a student visa.' },
      { type: 'h', text: 'Core documents' },
      { type: 'ul', items: [
        'Valid passport with at least six months validity',
        'University admission letter (and JW202 form for China)',
        'Completed visa application form and photographs',
        'Proof of funds or sponsorship',
        'Physical examination record and, where required, police clearance',
      ] },
      { type: 'h', text: 'Common mistakes to avoid' },
      { type: 'p', text: 'Inconsistent names across documents, expired photographs, insufficient proof of funds and last-minute submissions are the most common reasons for delays. We review every file before it is submitted.' },
      { type: 'h', text: 'Interview preparation' },
      { type: 'p', text: 'Some countries require a visa interview. We coach you on likely questions so you can answer confidently and consistently with your documents.' },
    ],
  },
  {
    slug: 'why-study-mbbs-in-china',
    title: 'Why Study MBBS in China? Costs, Recognition and Reality',
    topic: 'Study in China',
    excerpt:
      'English-medium MBBS in China is affordable and internationally recognised — here is what students should know before applying.',
    cover: chinaImg,
    author: 'Travia Admissions Team',
    date: 'February 2, 2025',
    readTime: '6 min read',
    body: [
      { type: 'p', text: 'China is a leading destination for MBBS, offering internationally recognised medical degrees at a fraction of the cost of Western countries.' },
      { type: 'h', text: 'Affordable and recognised' },
      { type: 'p', text: 'Many Chinese medical universities are listed by the WHO and recognised by major medical councils. Tuition is significantly lower than in the UK, Australia or Canada, with English-medium instruction available.' },
      { type: 'h', text: 'What to check before you apply' },
      { type: 'ul', items: [
        'Confirm the university is approved for international MBBS students',
        'Check licensing exam requirements in your home country',
        'Review the language of instruction and clinical rotation setup',
      ] },
      { type: 'h', text: 'How Travia helps' },
      { type: 'p', text: 'We only recommend reputable, approved universities and are transparent about costs, licensing and outcomes — so you can make a confident, informed decision.' },
    ],
  },
  {
    slug: 'first-month-in-china-student-guide',
    title: 'Your First Month in China: A Practical Student Guide',
    topic: 'General',
    excerpt:
      'Registration, residence permits, banking, SIM cards and settling in — everything you need for a smooth start.',
    cover: classroomImg,
    author: 'Travia Student Support',
    date: 'January 20, 2025',
    readTime: '5 min read',
    body: [
      { type: 'p', text: 'Arriving in a new country is exciting but comes with a to-do list. Here is how to handle your crucial first month in China.' },
      { type: 'h', text: 'Week one: register and settle' },
      { type: 'p', text: 'Complete your university registration, move into your accommodation and attend orientation. Our Shanghai team helps students with pickup and registration where needed.' },
      { type: 'h', text: 'Residence permit and essentials' },
      { type: 'p', text: 'Within 30 days you must convert your visa into a residence permit. You will also want a local bank account, a SIM card and mobile payment apps, which are essential for daily life in China.' },
      { type: 'h', text: 'Building your routine' },
      { type: 'p', text: 'Explore your campus, join student groups and get familiar with public transport. A little effort early on makes the rest of your studies far smoother — and our team stays available throughout.' },
    ],
  },
]

export const getInsight = (slug) => insights.find((a) => a.slug === slug)
