
export interface Announcement {
  id: string;
  title: string;
  content: string;
  date: string;
  category: 'Event' | 'News' | 'Holiday' | 'Academic';
}

export interface Program {
  id: string;
  name: string;
  description: string;
  duration: string;
  eligibility: string;
  image: string;
}

export interface Review {
  id: string;
  author: string;
  content: string;
  rating: number;
  date: string;
  status: 'pending' | 'approved';
}

export interface DocumentType {
  id: string;
  name: string;
  price: number;
}

export interface EnrollmentLink {
  id: string;
  label: string;
  url: string;
  description: string;
}

export interface GlobalState {
  announcements: Announcement[];
  programs: Program[];
  reviews: Review[];
  documentTypes: DocumentType[];
  enrollmentLinks: EnrollmentLink[];
}
