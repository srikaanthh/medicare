// Medical Tourism Data Types and Constants

export type Country = {
  code: string;
  name: string;
  flag: string;
  category: "well-established" | "easy-to-visit" | "both";
  visaEase: "easy" | "moderate" | "complex";
  medicalTourismRank?: number;
};

export type Condition = {
  id: string;
  name: string;
  category: "orthopedic" | "dental" | "cardiac" | "oncology" | "cosmetic" | "general" | "emergency";
  icon: string;
  avgCostRange: { min: number; max: number }; // USD
  recoveryDays: { min: number; max: number };
};

export type CredibilityMetric = {
  id: string;
  name: string;
  description: string;
  weight: number; // 0-100, importance factor
  icon: string;
};

export type Hospital = {
  id: string;
  name: string;
  country: string;
  city: string;
  address: string;
  coordinates: { lat: number; lng: number };
  phone: string;
  email: string;
  website: string;
  
  // Credibility metrics
  accreditations: string[];
  jciAccredited: boolean;
  governmentRating?: number; // 1-5
  yearsOperating: number;
  internationalPatientsPerYear?: number;
  insurancePartners: string[];
  
  // Specializations
  specializations: string[];
  
  // Pricing (in USD)
  treatments: {
    conditionId: string;
    minPrice: number;
    maxPrice: number;
    avgPrice: number;
    includesStay: boolean;
    stayDays?: number;
  }[];
  
  // Doctors
  leadDoctors: Doctor[];
  
  // Credibility score (calculated)
  credibilityScore: number; // 0-100
  
  // Images
  images: string[];
};

export type Doctor = {
  id: string;
  name: string;
  specialization: string;
  experience: number; // years
  qualifications: string[];
  languages: string[];
  successRate?: number; // if available
  proceduresPerformed?: number;
  photo: string;
};

export type Flight = {
  id: string;
  airline: string;
  airlineLogo: string;
  departureCity: string;
  arrivalCity: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  stops: number;
  price: number;
  currency: string;
  bookingUrl: string;
};

export type Accommodation = {
  id: string;
  name: string;
  type: "hotel" | "apartment" | "medical-stay" | "hostel";
  rating: number;
  pricePerNight: number;
  currency: string;
  distanceToHospital: string;
  amenities: string[];
  medicalFriendly: boolean;
  images: string[];
  bookingUrl: string;
  coordinates: { lat: number; lng: number };
};

// Constants

export const DESTINATION_COUNTRIES: Country[] = [
  // Well-established countries
  { code: "IN", name: "India", flag: "🇮🇳", category: "both", visaEase: "easy", medicalTourismRank: 1 },
  { code: "US", name: "United States", flag: "🇺🇸", category: "well-established", visaEase: "complex", medicalTourismRank: 5 },
  { code: "DE", name: "Germany", flag: "🇩🇪", category: "well-established", visaEase: "moderate", medicalTourismRank: 4 },
  { code: "AU", name: "Australia", flag: "🇦🇺", category: "well-established", visaEase: "moderate", medicalTourismRank: 6 },
  { code: "BR", name: "Brazil", flag: "🇧🇷", category: "well-established", visaEase: "easy", medicalTourismRank: 7 },
  { code: "RU", name: "Russia", flag: "🇷🇺", category: "well-established", visaEase: "moderate", medicalTourismRank: 8 },
  
  // Easy to visit (visa-friendly)
  { code: "TH", name: "Thailand", flag: "🇹🇭", category: "easy-to-visit", visaEase: "easy", medicalTourismRank: 2 },
  { code: "MX", name: "Mexico", flag: "🇲🇽", category: "easy-to-visit", visaEase: "easy", medicalTourismRank: 3 },
  { code: "CR", name: "Costa Rica", flag: "🇨🇷", category: "easy-to-visit", visaEase: "easy", medicalTourismRank: 9 },
];

export const RESIDENCE_COUNTRIES: Country[] = [
  { code: "US", name: "United States", flag: "🇺🇸", category: "well-established", visaEase: "complex" },
  { code: "GB", name: "United Kingdom", flag: "🇬🇧", category: "well-established", visaEase: "moderate" },
  { code: "CA", name: "Canada", flag: "🇨🇦", category: "well-established", visaEase: "moderate" },
  { code: "AU", name: "Australia", flag: "🇦🇺", category: "well-established", visaEase: "moderate" },
  { code: "DE", name: "Germany", flag: "🇩🇪", category: "well-established", visaEase: "moderate" },
  { code: "FR", name: "France", flag: "🇫🇷", category: "well-established", visaEase: "moderate" },
  { code: "IN", name: "India", flag: "🇮🇳", category: "both", visaEase: "easy" },
  { code: "AE", name: "UAE", flag: "🇦🇪", category: "well-established", visaEase: "easy" },
  { code: "SG", name: "Singapore", flag: "🇸🇬", category: "well-established", visaEase: "easy" },
  { code: "JP", name: "Japan", flag: "🇯🇵", category: "well-established", visaEase: "moderate" },
  { code: "KR", name: "South Korea", flag: "🇰🇷", category: "well-established", visaEase: "moderate" },
  { code: "NZ", name: "New Zealand", flag: "🇳🇿", category: "well-established", visaEase: "moderate" },
];

export const CONDITIONS: Condition[] = [
  // Orthopedic
  { id: "knee-replacement", name: "Knee Replacement", category: "orthopedic", icon: "🦵", avgCostRange: { min: 5000, max: 50000 }, recoveryDays: { min: 14, max: 42 } },
  { id: "hip-replacement", name: "Hip Replacement", category: "orthopedic", icon: "🦴", avgCostRange: { min: 6000, max: 55000 }, recoveryDays: { min: 14, max: 42 } },
  { id: "spinal-fusion", name: "Spinal Fusion", category: "orthopedic", icon: "🔩", avgCostRange: { min: 10000, max: 100000 }, recoveryDays: { min: 30, max: 90 } },
  { id: "acl-reconstruction", name: "ACL Reconstruction", category: "orthopedic", icon: "🏃", avgCostRange: { min: 3000, max: 25000 }, recoveryDays: { min: 14, max: 30 } },
  { id: "rotator-cuff", name: "Rotator Cuff Repair", category: "orthopedic", icon: "💪", avgCostRange: { min: 4000, max: 20000 }, recoveryDays: { min: 14, max: 28 } },
  { id: "fracture-fixation", name: "Fracture Fixation", category: "orthopedic", icon: "🩹", avgCostRange: { min: 2000, max: 15000 }, recoveryDays: { min: 7, max: 21 } },
  
  // Dental
  { id: "dental-implants", name: "Dental Implants (Full)", category: "dental", icon: "🦷", avgCostRange: { min: 1000, max: 30000 }, recoveryDays: { min: 3, max: 14 } },
  { id: "dental-crown", name: "Dental Crown", category: "dental", icon: "👑", avgCostRange: { min: 200, max: 3000 }, recoveryDays: { min: 1, max: 3 } },
  { id: "root-canal", name: "Root Canal", category: "dental", icon: "🔧", avgCostRange: { min: 100, max: 1500 }, recoveryDays: { min: 1, max: 3 } },
  { id: "teeth-whitening", name: "Teeth Whitening", category: "dental", icon: "✨", avgCostRange: { min: 100, max: 1000 }, recoveryDays: { min: 0, max: 1 } },
  
  // Cardiac
  { id: "bypass-surgery", name: "Heart Bypass Surgery", category: "cardiac", icon: "❤️", avgCostRange: { min: 10000, max: 150000 }, recoveryDays: { min: 30, max: 90 } },
  { id: "angioplasty", name: "Angioplasty", category: "cardiac", icon: "🫀", avgCostRange: { min: 5000, max: 50000 }, recoveryDays: { min: 7, max: 14 } },
  { id: "valve-replacement", name: "Heart Valve Replacement", category: "cardiac", icon: "🔄", avgCostRange: { min: 15000, max: 170000 }, recoveryDays: { min: 30, max: 90 } },
  
  // Oncology
  { id: "tumor-removal", name: "Tumor Removal", category: "oncology", icon: "🔬", avgCostRange: { min: 5000, max: 80000 }, recoveryDays: { min: 7, max: 30 } },
  { id: "chemotherapy", name: "Chemotherapy (Cycle)", category: "oncology", icon: "💉", avgCostRange: { min: 1000, max: 15000 }, recoveryDays: { min: 3, max: 7 } },
  
  // Cosmetic
  { id: "rhinoplasty", name: "Rhinoplasty", category: "cosmetic", icon: "👃", avgCostRange: { min: 2000, max: 15000 }, recoveryDays: { min: 7, max: 14 } },
  { id: "liposuction", name: "Liposuction", category: "cosmetic", icon: "✂️", avgCostRange: { min: 2000, max: 12000 }, recoveryDays: { min: 7, max: 21 } },
  { id: "facelift", name: "Facelift", category: "cosmetic", icon: "😊", avgCostRange: { min: 5000, max: 25000 }, recoveryDays: { min: 14, max: 28 } },
  
  // General/Emergency
  { id: "appendectomy", name: "Appendectomy", category: "emergency", icon: "🏥", avgCostRange: { min: 1500, max: 35000 }, recoveryDays: { min: 3, max: 14 } },
  { id: "hernia-repair", name: "Hernia Repair", category: "general", icon: "🩺", avgCostRange: { min: 2000, max: 20000 }, recoveryDays: { min: 7, max: 21 } },
  { id: "gallbladder", name: "Gallbladder Removal", category: "general", icon: "⚕️", avgCostRange: { min: 2000, max: 25000 }, recoveryDays: { min: 3, max: 14 } },
  { id: "cataract", name: "Cataract Surgery", category: "general", icon: "👁️", avgCostRange: { min: 1000, max: 10000 }, recoveryDays: { min: 1, max: 7 } },
  { id: "lasik", name: "LASIK Eye Surgery", category: "general", icon: "👓", avgCostRange: { min: 1000, max: 5000 }, recoveryDays: { min: 1, max: 3 } },
];

export const CREDIBILITY_METRICS: CredibilityMetric[] = [
  {
    id: "jci",
    name: "JCI Accreditation",
    description: "Joint Commission International - Gold standard for healthcare quality worldwide",
    weight: 25,
    icon: "🏅",
  },
  {
    id: "government",
    name: "Government Certification",
    description: "National health authority certification (NABH, TJC, etc.)",
    weight: 20,
    icon: "🏛️",
  },
  {
    id: "insurance",
    name: "Insurance Partners",
    description: "Number of major international insurance companies that cover treatments",
    weight: 15,
    icon: "🛡️",
  },
  {
    id: "experience",
    name: "Years of Operation",
    description: "Hospital's track record and established presence",
    weight: 15,
    icon: "📅",
  },
  {
    id: "international",
    name: "International Patients",
    description: "Annual volume of international patients treated",
    weight: 10,
    icon: "🌍",
  },
  {
    id: "specialization",
    name: "Specialization Match",
    description: "Hospital's expertise in your specific treatment",
    weight: 15,
    icon: "🎯",
  },
];

// Calculate credibility score for a hospital
export function calculateCredibilityScore(hospital: Hospital, conditionId: string): number {
  let score = 0;
  
  // JCI Accreditation (25 points)
  if (hospital.jciAccredited) {
    score += 25;
  }
  
  // Government Rating (20 points max)
  if (hospital.governmentRating) {
    score += (hospital.governmentRating / 5) * 20;
  }
  
  // Insurance Partners (15 points max)
  const insuranceScore = Math.min(hospital.insurancePartners.length / 5, 1) * 15;
  score += insuranceScore;
  
  // Years Operating (15 points max)
  const yearsScore = Math.min(hospital.yearsOperating / 30, 1) * 15;
  score += yearsScore;
  
  // International Patients (10 points max)
  if (hospital.internationalPatientsPerYear) {
    const intlScore = Math.min(hospital.internationalPatientsPerYear / 10000, 1) * 10;
    score += intlScore;
  }
  
  // Specialization Match (15 points)
  const condition = CONDITIONS.find(c => c.id === conditionId);
  if (condition && hospital.specializations.includes(condition.category)) {
    score += 15;
  }
  
  return Math.round(score);
}

// Mock hospital data (in production, this would come from a database/API)
export const MOCK_HOSPITALS: Hospital[] = [
  {
    id: "apollo-chennai",
    name: "Apollo Hospitals Chennai",
    country: "IN",
    city: "Chennai",
    address: "21 Greams Lane, Off Greams Road, Chennai - 600006",
    coordinates: { lat: 13.0569, lng: 80.2425 },
    phone: "+91-44-2829-3333",
    email: "contact@apollohospitals.com",
    website: "https://www.apollohospitals.com",
    accreditations: ["JCI", "NABH", "NABL"],
    jciAccredited: true,
    governmentRating: 5,
    yearsOperating: 40,
    internationalPatientsPerYear: 15000,
    insurancePartners: ["Aetna", "Cigna", "Blue Cross", "Allianz", "BUPA"],
    specializations: ["orthopedic", "cardiac", "oncology", "general", "dental"],
    treatments: [
      { conditionId: "knee-replacement", minPrice: 5500, maxPrice: 7500, avgPrice: 6500, includesStay: true, stayDays: 5 },
      { conditionId: "hip-replacement", minPrice: 6000, maxPrice: 8000, avgPrice: 7000, includesStay: true, stayDays: 6 },
      { conditionId: "bypass-surgery", minPrice: 7000, maxPrice: 12000, avgPrice: 9500, includesStay: true, stayDays: 7 },
      { conditionId: "dental-implants", minPrice: 800, maxPrice: 2000, avgPrice: 1200, includesStay: false },
    ],
    leadDoctors: [
      {
        id: "dr-prathap",
        name: "Dr. Prathap C Reddy",
        specialization: "Cardiology",
        experience: 45,
        qualifications: ["MBBS", "MD", "DM Cardiology"],
        languages: ["English", "Hindi", "Telugu"],
        proceduresPerformed: 25000,
        photo: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop",
      },
    ],
    credibilityScore: 95,
    images: ["https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=800&h=600&fit=crop"],
  },
  {
    id: "bumrungrad-bangkok",
    name: "Bumrungrad International Hospital",
    country: "TH",
    city: "Bangkok",
    address: "33 Sukhumvit 3, Wattana, Bangkok 10110",
    coordinates: { lat: 13.7467, lng: 100.5562 },
    phone: "+66-2-066-8888",
    email: "info@bumrungrad.com",
    website: "https://www.bumrungrad.com",
    accreditations: ["JCI", "HA Thailand"],
    jciAccredited: true,
    governmentRating: 5,
    yearsOperating: 44,
    internationalPatientsPerYear: 520000,
    insurancePartners: ["Aetna", "Cigna", "United Healthcare", "Allianz", "AXA", "BUPA"],
    specializations: ["orthopedic", "cardiac", "oncology", "cosmetic", "dental", "general"],
    treatments: [
      { conditionId: "knee-replacement", minPrice: 12000, maxPrice: 16000, avgPrice: 14000, includesStay: true, stayDays: 5 },
      { conditionId: "hip-replacement", minPrice: 13000, maxPrice: 17000, avgPrice: 15000, includesStay: true, stayDays: 6 },
      { conditionId: "dental-implants", minPrice: 1500, maxPrice: 3500, avgPrice: 2500, includesStay: false },
      { conditionId: "rhinoplasty", minPrice: 3000, maxPrice: 5000, avgPrice: 4000, includesStay: true, stayDays: 2 },
    ],
    leadDoctors: [
      {
        id: "dr-somchai",
        name: "Dr. Somchai Pinyopornpanish",
        specialization: "Orthopedic Surgery",
        experience: 25,
        qualifications: ["MD", "Fellowship Johns Hopkins"],
        languages: ["English", "Thai", "Mandarin"],
        proceduresPerformed: 8000,
        photo: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&h=200&fit=crop",
      },
    ],
    credibilityScore: 98,
    images: ["https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=600&fit=crop"],
  },
  {
    id: "cleveland-ohio",
    name: "Cleveland Clinic",
    country: "US",
    city: "Cleveland, Ohio",
    address: "9500 Euclid Avenue, Cleveland, OH 44195",
    coordinates: { lat: 41.5028, lng: -81.6214 },
    phone: "+1-216-444-2200",
    email: "international@ccf.org",
    website: "https://my.clevelandclinic.org",
    accreditations: ["TJC", "Magnet"],
    jciAccredited: false,
    governmentRating: 5,
    yearsOperating: 103,
    internationalPatientsPerYear: 5000,
    insurancePartners: ["Aetna", "Cigna", "United Healthcare", "Blue Cross", "Humana"],
    specializations: ["orthopedic", "cardiac", "oncology", "general"],
    treatments: [
      { conditionId: "knee-replacement", minPrice: 35000, maxPrice: 50000, avgPrice: 42000, includesStay: true, stayDays: 3 },
      { conditionId: "bypass-surgery", minPrice: 80000, maxPrice: 150000, avgPrice: 115000, includesStay: true, stayDays: 7 },
      { conditionId: "valve-replacement", minPrice: 120000, maxPrice: 170000, avgPrice: 145000, includesStay: true, stayDays: 10 },
    ],
    leadDoctors: [
      {
        id: "dr-marc",
        name: "Dr. Marc Gillinov",
        specialization: "Cardiothoracic Surgery",
        experience: 30,
        qualifications: ["MD", "Chief of Cardiac Surgery"],
        languages: ["English"],
        proceduresPerformed: 12000,
        photo: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200&h=200&fit=crop",
      },
    ],
    credibilityScore: 92,
    images: ["https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?w=800&h=600&fit=crop"],
  },
  {
    id: "fortis-delhi",
    name: "Fortis Memorial Research Institute",
    country: "IN",
    city: "Gurgaon",
    address: "Sector 44, Opposite HUDA City Centre, Gurgaon - 122002",
    coordinates: { lat: 28.4377, lng: 77.0432 },
    phone: "+91-124-4962200",
    email: "enquiries@fortishealthcare.com",
    website: "https://www.fortishealthcare.com",
    accreditations: ["JCI", "NABH"],
    jciAccredited: true,
    governmentRating: 5,
    yearsOperating: 23,
    internationalPatientsPerYear: 8000,
    insurancePartners: ["Aetna", "Cigna", "Allianz", "BUPA"],
    specializations: ["orthopedic", "cardiac", "oncology", "general", "cosmetic"],
    treatments: [
      { conditionId: "knee-replacement", minPrice: 5000, maxPrice: 6500, avgPrice: 5800, includesStay: true, stayDays: 4 },
      { conditionId: "spinal-fusion", minPrice: 8000, maxPrice: 12000, avgPrice: 10000, includesStay: true, stayDays: 7 },
      { conditionId: "tumor-removal", minPrice: 4000, maxPrice: 8000, avgPrice: 6000, includesStay: true, stayDays: 5 },
    ],
    leadDoctors: [
      {
        id: "dr-ashok",
        name: "Dr. Ashok Rajgopal",
        specialization: "Orthopedic Surgery",
        experience: 35,
        qualifications: ["MBBS", "MS Orthopedics", "Padma Shri"],
        languages: ["English", "Hindi"],
        proceduresPerformed: 35000,
        photo: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=200&h=200&fit=crop",
      },
    ],
    credibilityScore: 93,
    images: ["https://images.unsplash.com/photo-1632833239869-a37e3a5806d2?w=800&h=600&fit=crop"],
  },
  {
    id: "christus-muguerza",
    name: "CHRISTUS Muguerza Hospital",
    country: "MX",
    city: "Monterrey",
    address: "Av. Hidalgo 2525 Pte., Obispado, Monterrey, N.L. 64060",
    coordinates: { lat: 25.6714, lng: -100.3499 },
    phone: "+52-81-8399-3400",
    email: "contacto@christusmuguerza.com.mx",
    website: "https://www.christusmuguerza.com.mx",
    accreditations: ["JCI", "CSG"],
    jciAccredited: true,
    governmentRating: 4,
    yearsOperating: 88,
    internationalPatientsPerYear: 3000,
    insurancePartners: ["Blue Cross", "Aetna", "Cigna"],
    specializations: ["orthopedic", "cardiac", "general", "dental"],
    treatments: [
      { conditionId: "knee-replacement", minPrice: 12000, maxPrice: 18000, avgPrice: 15000, includesStay: true, stayDays: 4 },
      { conditionId: "dental-implants", minPrice: 900, maxPrice: 1800, avgPrice: 1350, includesStay: false },
      { conditionId: "hernia-repair", minPrice: 3500, maxPrice: 5500, avgPrice: 4500, includesStay: true, stayDays: 2 },
    ],
    leadDoctors: [
      {
        id: "dr-rodriguez",
        name: "Dr. Carlos Rodriguez",
        specialization: "Orthopedic Surgery",
        experience: 20,
        qualifications: ["MD", "Fellowship Mayo Clinic"],
        languages: ["English", "Spanish"],
        proceduresPerformed: 5000,
        photo: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop",
      },
    ],
    credibilityScore: 85,
    images: ["https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=800&h=600&fit=crop"],
  },
  {
    id: "charite-berlin",
    name: "Charité - Universitätsmedizin Berlin",
    country: "DE",
    city: "Berlin",
    address: "Charitéplatz 1, 10117 Berlin",
    coordinates: { lat: 52.5259, lng: 13.3777 },
    phone: "+49-30-450-50",
    email: "international@charite.de",
    website: "https://www.charite.de",
    accreditations: ["KTQ", "ESMO"],
    jciAccredited: false,
    governmentRating: 5,
    yearsOperating: 313,
    internationalPatientsPerYear: 4000,
    insurancePartners: ["Allianz", "AXA", "Cigna", "BUPA"],
    specializations: ["orthopedic", "cardiac", "oncology", "general"],
    treatments: [
      { conditionId: "knee-replacement", minPrice: 15000, maxPrice: 22000, avgPrice: 18500, includesStay: true, stayDays: 5 },
      { conditionId: "bypass-surgery", minPrice: 25000, maxPrice: 45000, avgPrice: 35000, includesStay: true, stayDays: 10 },
      { conditionId: "tumor-removal", minPrice: 15000, maxPrice: 35000, avgPrice: 25000, includesStay: true, stayDays: 7 },
    ],
    leadDoctors: [
      {
        id: "dr-mueller",
        name: "Prof. Dr. Karl Max Müller",
        specialization: "Oncology",
        experience: 28,
        qualifications: ["MD", "PhD", "Professor"],
        languages: ["English", "German", "French"],
        proceduresPerformed: 6000,
        photo: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=200&h=200&fit=crop",
      },
    ],
    credibilityScore: 90,
    images: ["https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=800&h=600&fit=crop"],
  },
  {
    id: "hospital-clinica-biblica",
    name: "Hospital Clínica Bíblica",
    country: "CR",
    city: "San José",
    address: "Calle Central y Primera, Avenidas 14 y 16, San José",
    coordinates: { lat: 9.9344, lng: -84.0807 },
    phone: "+506-2522-1000",
    email: "info@clinicabiblica.com",
    website: "https://www.clinicabiblica.com",
    accreditations: ["JCI"],
    jciAccredited: true,
    governmentRating: 4,
    yearsOperating: 95,
    internationalPatientsPerYear: 5000,
    insurancePartners: ["Blue Cross", "Aetna", "Cigna"],
    specializations: ["orthopedic", "dental", "cosmetic", "general"],
    treatments: [
      { conditionId: "knee-replacement", minPrice: 14000, maxPrice: 20000, avgPrice: 17000, includesStay: true, stayDays: 4 },
      { conditionId: "dental-implants", minPrice: 800, maxPrice: 1500, avgPrice: 1150, includesStay: false },
      { conditionId: "rhinoplasty", minPrice: 3500, maxPrice: 5500, avgPrice: 4500, includesStay: true, stayDays: 2 },
    ],
    leadDoctors: [
      {
        id: "dr-vargas",
        name: "Dr. Roberto Vargas",
        specialization: "Cosmetic Surgery",
        experience: 22,
        qualifications: ["MD", "Board Certified Plastic Surgeon"],
        languages: ["English", "Spanish"],
        proceduresPerformed: 4500,
        photo: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop",
      },
    ],
    credibilityScore: 82,
    images: ["https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=600&fit=crop"],
  },
];

// Mock flights (in production, integrate with flight APIs like Skyscanner, Amadeus)
export const MOCK_FLIGHTS: Flight[] = [
  {
    id: "fl-1",
    airline: "Emirates",
    airlineLogo: "https://logos-world.net/wp-content/uploads/2020/03/Emirates-Logo.png",
    departureCity: "New York (JFK)",
    arrivalCity: "Mumbai (BOM)",
    departureTime: "22:00",
    arrivalTime: "23:30+1",
    duration: "15h 30m",
    stops: 1,
    price: 850,
    currency: "USD",
    bookingUrl: "https://www.emirates.com",
  },
  {
    id: "fl-2",
    airline: "Thai Airways",
    airlineLogo: "https://logos-world.net/wp-content/uploads/2023/01/Thai-Airways-Logo.png",
    departureCity: "Los Angeles (LAX)",
    arrivalCity: "Bangkok (BKK)",
    departureTime: "23:55",
    arrivalTime: "06:30+2",
    duration: "18h 35m",
    stops: 1,
    price: 920,
    currency: "USD",
    bookingUrl: "https://www.thaiairways.com",
  },
  {
    id: "fl-3",
    airline: "Lufthansa",
    airlineLogo: "https://logos-world.net/wp-content/uploads/2020/10/Lufthansa-Logo.png",
    departureCity: "Chicago (ORD)",
    arrivalCity: "Berlin (BER)",
    departureTime: "17:30",
    arrivalTime: "08:45+1",
    duration: "9h 15m",
    stops: 0,
    price: 680,
    currency: "USD",
    bookingUrl: "https://www.lufthansa.com",
  },
];

// Mock accommodations
export const MOCK_ACCOMMODATIONS: Accommodation[] = [
  {
    id: "acc-1",
    name: "Taj Lands End",
    type: "hotel",
    rating: 4.8,
    pricePerNight: 150,
    currency: "USD",
    distanceToHospital: "2.5 km",
    amenities: ["Free WiFi", "Airport Shuttle", "Medical Concierge", "Room Service", "Pharmacy"],
    medicalFriendly: true,
    images: ["https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop"],
    bookingUrl: "https://www.tajhotels.com",
    coordinates: { lat: 19.0342, lng: 72.8213 },
  },
  {
    id: "acc-2",
    name: "Amari Watergate Bangkok",
    type: "hotel",
    rating: 4.5,
    pricePerNight: 95,
    currency: "USD",
    distanceToHospital: "1.8 km",
    amenities: ["Free WiFi", "Pool", "Medical Assistance", "Restaurant", "24/7 Reception"],
    medicalFriendly: true,
    images: ["https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&h=600&fit=crop"],
    bookingUrl: "https://www.amari.com",
    coordinates: { lat: 13.7520, lng: 100.5390 },
  },
  {
    id: "acc-3",
    name: "Medical Stay Guesthouse",
    type: "medical-stay",
    rating: 4.6,
    pricePerNight: 45,
    currency: "USD",
    distanceToHospital: "0.5 km",
    amenities: ["Nursing Support", "Medical Equipment", "Meals Included", "Transportation"],
    medicalFriendly: true,
    images: ["https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&h=600&fit=crop"],
    bookingUrl: "#",
    coordinates: { lat: 28.4385, lng: 77.0428 },
  },
];

// Utility functions
export function getHospitalsByCountry(countryCode: string): Hospital[] {
  return MOCK_HOSPITALS.filter(h => h.country === countryCode);
}

export function getHospitalsByCondition(conditionId: string): Hospital[] {
  return MOCK_HOSPITALS.filter(h => 
    h.treatments.some(t => t.conditionId === conditionId)
  );
}

export function getHospitalsForSearch(
  conditionId: string,
  residenceCountry: string,
  scope: "domestic" | "international"
): Hospital[] {
  let hospitals = getHospitalsByCondition(conditionId);
  
  if (scope === "domestic") {
    hospitals = hospitals.filter(h => h.country === residenceCountry);
  } else {
    hospitals = hospitals.filter(h => h.country !== residenceCountry);
  }
  
  // Sort by credibility score
  return hospitals.sort((a, b) => b.credibilityScore - a.credibilityScore);
}

export function formatPrice(amount: number, currency: string = "USD"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getConditionCategories(): string[] {
  return [...new Set(CONDITIONS.map(c => c.category))];
}

export function getConditionsByCategory(category: string): Condition[] {
  return CONDITIONS.filter(c => c.category === category);
}
