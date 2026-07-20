import chinaImg from '../assets/images/china.jpg'
import malaysiaImg from '../assets/images/malaysia.jpg'
import turkeyImg from '../assets/images/turkey.jpg'
import cyprusImg from '../assets/images/cyprus.jpg'
import azerbaijanImg from '../assets/images/azerbaijan.jpg'
import kyrgyzstanImg from '../assets/images/kyrgyzstan.jpg'
import ukImg from '../assets/images/uk.jpg'
import australiaImg from '../assets/images/australia.jpg'
import canadaImg from '../assets/images/canada.jpg'

// Destinations Travia works with — China is the flagship.
export const destinations = [
  {
    slug: 'china',
    name: 'China',
    flag: '🇨🇳',
    region: 'China',
    flagship: true,
    image: chinaImg,
    blurb:
      "Travia's home base. With our team on the ground in Shanghai, we place students into China's top-ranked universities across MBBS, engineering, business and Chinese language programs — often with generous scholarships.",
    universities: [
      'Fudan University',
      'Shanghai Jiao Tong University',
      'Zhejiang University',
      'Nanjing Medical University',
      'Wuhan University',
      'Southeast University',
    ],
    programs: ['MBBS (English medium)', 'Engineering', 'Business & Management', 'Chinese Language (HSK)', 'Computer Science'],
    requirements: [
      'Higher Secondary / A-Levels for Bachelor’s (60%+ recommended)',
      'Relevant Bachelor’s degree for Master’s',
      'Valid passport (6+ months validity)',
      'Physical examination record',
      'No IELTS required for most English-medium programs',
    ],
    documents: [
      'Passport copy',
      'Academic transcripts & certificates',
      'Passport-size photographs',
      'Study plan / personal statement',
      'Physical examination form',
      'Police clearance certificate',
    ],
    ielts: 'Not required for most English-medium programs',
    tuitionRange: 'USD 3,000 – 6,000 / year',
    costOfLiving: 'USD 250 – 500 / month depending on city',
    intakes: ['March (Spring)', 'September (Autumn)'],
    processingTime: '4 – 8 weeks',
  },
  {
    slug: 'malaysia',
    name: 'Malaysia',
    flag: '🇲🇾',
    region: 'Asia',
    image: malaysiaImg,
    blurb:
      'Affordable, English-taught degrees in a modern, multicultural hub. Malaysia offers globally recognised programs and a welcoming environment for international students.',
    universities: [
      'University of Malaya',
      'Universiti Putra Malaysia',
      'Taylor’s University',
      'UCSI University',
    ],
    programs: ['Business & Management', 'Engineering', 'Information Technology', 'Hospitality'],
    requirements: [
      'Higher Secondary / A-Levels for Bachelor’s',
      'Relevant Bachelor’s degree for Master’s',
      'Valid passport',
      'English proficiency (varies by program)',
    ],
    documents: ['Passport copy', 'Academic transcripts', 'Photographs', 'Statement of purpose'],
    ielts: 'IELTS 5.5 – 6.0 (program dependent)',
    tuitionRange: 'USD 3,500 – 7,000 / year',
    costOfLiving: 'USD 300 – 500 / month',
    intakes: ['February', 'September'],
    processingTime: '3 – 6 weeks',
  },
  {
    slug: 'turkey',
    name: 'Turkey',
    flag: '🇹🇷',
    region: 'Europe',
    image: turkeyImg,
    blurb:
      'A bridge between Europe and Asia with high-quality, affordable universities, rich culture and a growing range of English-taught programs.',
    universities: [
      'Istanbul University',
      'Middle East Technical University',
      'Koç University',
      'Bilkent University',
    ],
    programs: ['Engineering', 'Medicine', 'Business', 'International Relations'],
    requirements: [
      'Higher Secondary / A-Levels for Bachelor’s',
      'Relevant Bachelor’s degree for Master’s',
      'Valid passport',
      'Entrance exam or equivalent for some programs',
    ],
    documents: ['Passport copy', 'Academic transcripts', 'Photographs', 'Motivation letter'],
    ielts: 'IELTS 6.0 for English-taught programs (varies)',
    tuitionRange: 'USD 2,500 – 8,000 / year',
    costOfLiving: 'USD 300 – 550 / month',
    intakes: ['February', 'September'],
    processingTime: '4 – 8 weeks',
  },
  {
    slug: 'cyprus',
    name: 'Cyprus',
    flag: '🇨🇾',
    region: 'Europe',
    image: cyprusImg,
    blurb:
      'European-standard education in English at attractive tuition rates, with a sunny Mediterranean lifestyle and straightforward admissions.',
    universities: [
      'Eastern Mediterranean University',
      'Cyprus International University',
      'Near East University',
      'University of Nicosia',
    ],
    programs: ['Business', 'Engineering', 'Medicine', 'Tourism & Hospitality'],
    requirements: [
      'Higher Secondary / A-Levels for Bachelor’s',
      'Relevant Bachelor’s degree for Master’s',
      'Valid passport',
    ],
    documents: ['Passport copy', 'Academic transcripts', 'Photographs'],
    ielts: 'IELTS not always required (foundation option available)',
    tuitionRange: 'USD 3,000 – 6,500 / year',
    costOfLiving: 'USD 300 – 500 / month',
    intakes: ['February', 'September'],
    processingTime: '2 – 5 weeks',
  },
  {
    slug: 'azerbaijan',
    name: 'Azerbaijan',
    flag: '🇦🇿',
    region: 'Asia',
    image: azerbaijanImg,
    blurb:
      'An emerging study destination offering affordable medical and engineering degrees with a safe, welcoming environment for international students.',
    universities: [
      'Azerbaijan Medical University',
      'Baku State University',
      'Khazar University',
    ],
    programs: ['Medicine (MBBS)', 'Engineering', 'Business', 'Dentistry'],
    requirements: [
      'Higher Secondary / A-Levels for Bachelor’s',
      'Valid passport',
      'Subject prerequisites for medical programs',
    ],
    documents: ['Passport copy', 'Academic transcripts', 'Photographs', 'Medical fitness certificate'],
    ielts: 'IELTS not mandatory for most programs',
    tuitionRange: 'USD 3,000 – 5,000 / year',
    costOfLiving: 'USD 250 – 450 / month',
    intakes: ['September', 'February'],
    processingTime: '3 – 6 weeks',
  },
  {
    slug: 'kyrgyzstan',
    name: 'Kyrgyzstan',
    flag: '🇰🇬',
    region: 'Asia',
    image: kyrgyzstanImg,
    blurb:
      'One of the most affordable routes to a recognised medical degree, popular for MBBS with low tuition and living costs.',
    universities: [
      'Kyrgyz State Medical Academy',
      'International School of Medicine',
      'Osh State University',
    ],
    programs: ['Medicine (MBBS)', 'Dentistry', 'Pharmacy'],
    requirements: [
      'Higher Secondary with science subjects',
      'Valid passport',
      'Minimum marks in Biology, Chemistry, Physics',
    ],
    documents: ['Passport copy', 'Academic transcripts', 'Photographs', 'Medical fitness certificate'],
    ielts: 'IELTS not required',
    tuitionRange: 'USD 2,500 – 4,000 / year',
    costOfLiving: 'USD 200 – 350 / month',
    intakes: ['September', 'February'],
    processingTime: '3 – 5 weeks',
  },
  {
    slug: 'uk',
    name: 'United Kingdom',
    flag: '🇬🇧',
    region: 'Europe',
    image: ukImg,
    blurb:
      'World-leading universities, prestigious qualifications and post-study work opportunities in one of the most sought-after study destinations.',
    universities: [
      'University of Manchester',
      'University of Glasgow',
      'University of Birmingham',
      'Coventry University',
    ],
    programs: ['Business & Finance', 'Engineering', 'Computer Science', 'Law'],
    requirements: [
      'Higher Secondary / A-Levels for Bachelor’s',
      'Relevant Bachelor’s degree for Master’s',
      'Valid passport',
      'Proof of funds',
    ],
    documents: ['Passport copy', 'Academic transcripts', 'IELTS result', 'Personal statement', 'References'],
    ielts: 'IELTS 6.0 – 6.5 overall',
    tuitionRange: 'GBP 12,000 – 22,000 / year',
    costOfLiving: 'GBP 900 – 1,300 / month',
    intakes: ['January', 'September'],
    processingTime: '4 – 8 weeks',
  },
  {
    slug: 'australia',
    name: 'Australia',
    flag: '🇦🇺',
    region: 'Oceania',
    image: australiaImg,
    blurb:
      'High-quality education, a great lifestyle and strong post-study work rights make Australia a top choice for ambitious students.',
    universities: [
      'University of Melbourne',
      'Monash University',
      'University of Sydney',
      'Deakin University',
    ],
    programs: ['Information Technology', 'Business', 'Engineering', 'Health Sciences'],
    requirements: [
      'Higher Secondary / A-Levels for Bachelor’s',
      'Relevant Bachelor’s degree for Master’s',
      'Valid passport',
      'Genuine Student (GS) requirement',
    ],
    documents: ['Passport copy', 'Academic transcripts', 'IELTS result', 'Statement of purpose', 'Proof of funds'],
    ielts: 'IELTS 6.0 – 6.5 overall',
    tuitionRange: 'AUD 25,000 – 40,000 / year',
    costOfLiving: 'AUD 1,500 – 2,200 / month',
    intakes: ['February', 'July'],
    processingTime: '6 – 10 weeks',
  },
  {
    slug: 'canada',
    name: 'Canada',
    flag: '🇨🇦',
    region: 'Americas',
    image: canadaImg,
    blurb:
      'Affordable world-class education, a welcoming immigration pathway and post-graduation work permits attract students from around the globe.',
    universities: [
      'University of Toronto',
      'University of British Columbia',
      'University of Alberta',
      'Seneca College',
    ],
    programs: ['Business', 'Computer Science', 'Engineering', 'Health & Nursing'],
    requirements: [
      'Higher Secondary / A-Levels for Bachelor’s',
      'Relevant Bachelor’s degree for Master’s',
      'Valid passport',
      'Proof of funds (GIC)',
    ],
    documents: ['Passport copy', 'Academic transcripts', 'IELTS result', 'Statement of purpose', 'Proof of funds'],
    ielts: 'IELTS 6.0 – 6.5 overall',
    tuitionRange: 'CAD 15,000 – 30,000 / year',
    costOfLiving: 'CAD 1,200 – 1,800 / month',
    intakes: ['January', 'May', 'September'],
    processingTime: '6 – 12 weeks',
  },
]

export const getDestination = (slug) => destinations.find((d) => d.slug === slug)

// Filter chips: "All" plus the unique regions (China first) so every
// destination is always reachable from a chip.
export const destinationRegions = [
  'All',
  ...Array.from(new Set(destinations.map((d) => d.region))).sort((a, b) =>
    a === 'China' ? -1 : b === 'China' ? 1 : a.localeCompare(b),
  ),
]
