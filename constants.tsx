
import { Announcement, Program, DocumentType, EnrollmentLink, Review } from './types';

export const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: '1',
    title: 'School Year 2024-2025 Enrollment Now Open!',
    content: 'We are officially accepting applications for the upcoming school year. Early bird discounts apply until May 30.',
    date: '2024-03-15',
    category: 'Academic'
  },
  {
    id: '2',
    title: 'Annual Intramurals 2024',
    content: 'Join us for a week of sportsmanship and fun starting from April 10th to April 15th.',
    date: '2024-03-20',
    category: 'Event'
  }
];

export const INITIAL_PROGRAMS: Program[] = [
  {
    id: 'p1',
    name: 'Pre-School',
    description: 'Nurturing young minds through play-based learning and creative exploration.',
    duration: '2 Years (Nursery & Kinder)',
    eligibility: 'Ages 3-5 years old',
    image: 'https://picsum.photos/seed/preschool/800/600'
  },
  {
    id: 'p2',
    name: 'Grade School',
    description: 'Providing a solid foundation in core subjects while fostering character development.',
    duration: '6 Years (Grade 1-6)',
    eligibility: 'Ages 6+ and completion of Kinder',
    image: 'https://picsum.photos/seed/gradeschool/800/600'
  },
  {
    id: 'p3',
    name: 'Junior High School',
    description: 'Developing critical thinking and independence as students prepare for higher education.',
    duration: '4 Years (Grade 7-10)',
    eligibility: 'Completion of Grade 6',
    image: 'https://picsum.photos/seed/jhs/800/600'
  },
  {
    id: 'p4',
    name: 'Senior High School',
    description: 'Specialized tracks (STEM, ABM, HUMSS) to jumpstart college readiness.',
    duration: '2 Years (Grade 11-12)',
    eligibility: 'Completion of Grade 10',
    image: 'https://picsum.photos/seed/shs/800/600'
  }
];

export const INITIAL_DOCUMENTS: DocumentType[] = [
  { id: 'd1', name: 'Official Transcript of Records', price: 150 },
  { id: 'd2', name: 'Good Moral Certificate', price: 100 },
  { id: 'd3', name: 'Diploma Replacement', price: 500 },
  { id: 'd4', name: 'Certification of Enrollment', price: 50 }
];

export const INITIAL_ENROLLMENT_LINKS: EnrollmentLink[] = [
  {
    id: 'e1',
    label: 'New Student Online Portal',
    url: 'https://example.com/enroll/new',
    description: 'For students applying to Sacred Heart School for the first time.'
  },
  {
    id: 'e2',
    label: 'Returning Student Registration',
    url: 'https://example.com/enroll/returning',
    description: 'Quick re-enrollment for existing students.'
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'r1',
    author: 'Maria Santos',
    content: 'The teachers are very supportive and my child loves the environment here.',
    rating: 5,
    date: '2024-02-10',
    status: 'approved'
  },
  {
    id: 'r2',
    author: 'Juan Dela Cruz',
    content: 'Great facilities and very organized administration. Highly recommended.',
    rating: 4,
    date: '2024-01-25',
    status: 'approved'
  }
];
