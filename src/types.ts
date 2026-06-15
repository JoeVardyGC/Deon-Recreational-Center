export interface Activity {
  id: string;
  name: string;
  category: 'racing' | 'adventure' | 'water' | 'sports' | 'leisure';
  description: string;
  fullDescription: string;
  priceGHS: number;
  duration: string;
  minAge: number;
  safetyLevel: 'All Ages' | 'Moderate' | 'High Adrenaline';
  intensity: 'Low' | 'Medium' | 'High';
  image: string;
  additionalImages?: string[];
}

export interface PricingPackage {
  id: string;
  name: string;
  priceGHS: number;
  badge?: string;
  description: string;
  includedActivities: string[];
  features: string[];
  targetAudience: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: 'meals' | 'drinks' | 'snacks' | 'coffee' | 'desserts';
  priceGHS: number;
  description: string;
  isPopular?: boolean;
}

export interface GalleryItem {
  id: string;
  category: 'racing' | 'zipline' | 'pool' | 'events' | 'dining' | 'horse riding' | 'family';
  title: string;
  imageUrl: string;
  photographer?: string;
}

export interface EventBooking {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  eventType: 'birthday' | 'corporate' | 'school' | 'teambuilding' | 'private' | 'graduation';
  estimatedGuests: number;
  eventDate: string;
  notes?: string;
  status: 'Pending' | 'Confirmed';
}

export interface SafetyWaiver {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  agreedToTerms: boolean;
  signedDate: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
}

export interface SelectedItem {
  activityId: string;
  qtyAdults: number;
  qtyKids: number;
}

