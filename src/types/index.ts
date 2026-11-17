export interface PropertyUnit {
  id: string;
  name: string;
  type: string;
  pricePerNight: number;
  available: boolean;
  bedrooms: number;
  bathrooms: number;
  areaSqFt: number;
  features: string[];
}

export interface Property {
  id: string;
  slug: string;
  name: string;
  address: string;
  city: string;
  region: string;
  price: string;
  numericPrice: number;
  pricePerNight: number;
  rating: number;
  reviewsCount: number;
  completionDate: string;
  drawTotal?: string;
  description: string;
  shortDescription: string;
  type: 'Apartment' | 'Villa' | 'Penthouse' | 'Mountain Residence' | 'Plot / Land' | 'Commercial';
  bedrooms: number;
  bathrooms: number;
  areaSqFt: number;
  areaSqm: number;
  isUpcoming: boolean;
  isAvailable: boolean;
  featured?: boolean;
  images: string[];
  units: PropertyUnit[];
  amenities: string[];
  coordinates: {
    lat: number;
    lng: number;
  };
  cleaningFee: number;
  taxRate: number;
  weeklyDiscountPercent: number;
}

export interface Agent {
  id: string;
  name: string;
  designation: string;
  experienceYears: number;
  phone: string;
  email: string;
  image: string;
  bio: string;
  activeListings: number;
  languages: string[];
}

export interface BookingDetails {
  propertyId: string;
  propertyName: string;
  propertyAddress: string;
  propertyImage: string;
  unitId: string;
  unitName: string;
  checkIn: string; // YYYY-MM-DD
  checkOut: string; // YYYY-MM-DD
  nights: number;
  guests: number;
  nightlyRate: number;
  subtotal: number;
  weeklyDiscount: number;
  cleaningFee: number;
  taxes: number;
  total: number;
  paymentOption: 'full' | 'split';
  splitAmountNow?: number;
  splitAmountLater?: number;
  paymentMethod?: string;
}

export interface UserProfile {
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  reservations: ConfirmedReservation[];
}

export interface ConfirmedReservation extends BookingDetails {
  bookingId: string;
  createdAt: string;
  status: 'Confirmed' | 'Pending' | 'Completed';
  guestName: string;
  guestEmail: string;
  guestPhone: string;
}

export interface CorporateProject {
  id: string;
  slug: string;
  name: string;
  category: string;
  industry: 'Real Estate' | 'Construction' | 'Manufacturing' | 'Agriculture' | 'Industrial' | 'Technology';
  shortDescription: string;
  fullDescription: string;
  image: string;
  gallery: string[];
  location: string;
  status: string;
  highlights: string[];
  specifications: { label: string; value: string }[];
  relatedProjectSlugs: string[];
}

export interface MeetingBooking {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  companyName?: string;
  department: string;
  subject: string;
  preferredDate: string;
  preferredTime: string;
  message?: string;
  createdAt: string;
  status: 'Confirmed' | 'Pending' | 'Completed' | 'Cancelled';
  source?: 'Book a Call' | 'Book a Meeting' | 'Contact Inquiry';
  channel?: 'video' | 'phone' | 'in_person';
}

export interface HeroSlide {
  id: string;
  headline: string;
  subtitle: string;
  industry: string;
  image: string;
  projectLink: string;
  projectTitle: string;
  description: string;
}

export interface BusinessDivision {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  projectCount: string;
  link: string;
}

export interface CompanyInfo {
  name: string;
  shortName: string;
  fullName: string;
  tagline: string;
  description: string;
  address: string;
  phone: string;
  whatsapp: string;
  email: string;
  logoUrl?: string;
  foundedYear: number;
  activeProjects: number;
  totalProperties: number;
  happyClients: number;
  yearsExperience: number;
}

export interface SiteHeroConfig {
  badgeText: string;
  heroTitle: string;
  heroSubtitle: string;
  heroTagline: string;
  circularBadgeText: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  videoModalEyebrow: string;
  videoModalTitle: string;
  videoModalOverlayHeading: string;
  videoModalOverlaySubheading: string;
  videoModalImage: string;
  slides: HeroSlide[];
}

export interface SiteSeoConfig {
  domain: string;
  siteTitle: string;
  metaDescription: string;
  ogImage: string;
  gaMeasurementId?: string;
}

export interface HomeSectionsContent {
  // Home: Divisions & Ventures section
  divisionsEyebrow: string;
  divisionsHeading: string;
  divisionsDescription: string;
  divisionsStatLabel: string;
  divisionsStatDescription: string;
  divisionsCtaLabel: string;
  // Home: Mandate / About snippet
  mandateEyebrow: string;
  mandateHeading: string;
  mandateDescription: string;
  mandateCtaLabel: string;
  // Home: Construction Spotlight
  constructionEyebrow: string;
  constructionTitle: string;
  constructionDescription: string;
  constructionStat1Value: string;
  constructionStat1Label: string;
  constructionStat2Value: string;
  constructionStat2Label: string;
  constructionImage: string;
  constructionCtaLabel: string;
  // Home: Real Estate Showcase
  residentialsEyebrow: string;
  residentialsHeading: string;
  residentialsCtaLabel: string;
  // Home: Industrial Operations heading
  industrialEyebrow: string;
  industrialHeading: string;
  // Home: Why Choose SRS
  whyEyebrow: string;
  whyTitle: string;
  whyDescription: string;
  whyStats: { value: string; label: string }[];
  whyCard1Title: string;
  whyCard1Description: string;
  whyCard2Title: string;
  whyCard2Description: string;
  // Home: Bottom CTA
  ctaEyebrow: string;
  ctaHeadline: string;
  ctaDescription: string;
  ctaPrimaryLabel: string;
  ctaSecondaryLabel: string;
  // About Us Page
  aboutHeroBadge: string;
  aboutHeroHeadline: string;
  aboutHeroDescription: string;
  aboutHeroImage: string;
  aboutMissionTitle: string;
  aboutMissionBody: string;
  aboutVisionTitle: string;
  aboutVisionBody: string;
  aboutDivisionsEyebrow: string;
  aboutDivisionsHeading: string;
  aboutGovernanceEyebrow: string;
  aboutGovernanceTitle: string;
  aboutGovernanceBody: string;
  aboutCtaHeadline: string;
  aboutCtaDescription: string;
  aboutCtaPrimaryLabel: string;
  aboutCtaSecondaryLabel: string;
  // Contact Us Page
  contactEyebrow: string;
  contactHeadline: string;
  contactDescription: string;
  contactOfficeHeading: string;
  contactBusinessHours: string;
  contactWhatsappTitle: string;
  contactWhatsappSubtitle: string;
  contactSchedulerEyebrow: string;
  contactSchedulerTitle: string;
  contactSchedulerDescription: string;
  contactSuccessTitle: string;
  contactSuccessMessage: string;
  // Properties, Projects & Meeting Pages
  propertiesPageTitle: string;
  propertiesPageSubtitle: string;
  propertiesAvailableHeading: string;
  propertiesUpcomingHeading: string;
  projectsPageEyebrow: string;
  projectsPageTitle: string;
  projectsPageSubtitle: string;
  meetingPageEyebrow: string;
  meetingPageTitle: string;
  meetingPageSubtitle: string;
}

export interface SiteContentData {
  companyInfo: CompanyInfo;
  hero: SiteHeroConfig;
  sections: HomeSectionsContent;
  seo?: SiteSeoConfig;
  divisions: BusinessDivision[];
  projects: CorporateProject[];
  properties: Property[];
  agents: Agent[];
}
