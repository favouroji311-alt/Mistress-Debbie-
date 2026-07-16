export interface ServicePrice {
  duration: string;
  price: number;
  description: string;
}

export interface KinkCategory {
  id: string;
  title: string;
  description: string;
  intensity: 'Soft' | 'Medium' | 'Hard';
  icon: string;
}

export interface SessionGalleryItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  description: string;
}

export interface BookingInquiry {
  id: string;
  name: string;
  email: string;
  telegram?: string;
  zangi?: string;
  selectedDuration: string;
  basePrice: number;
  sessionDate: string;
  sessionTime: string;
  fetishes: string[];
  hardLimits: string;
  specialRequests: string;
  status: 'Pending' | 'Approved' | 'Declined';
  submittedAt: string;
}

export interface Testimonial {
  id: string;
  alias: string;
  role: string;
  text: string;
  date: string;
  verified: boolean;
}

