/**
 * Royal Fitness Club (रॉयल फिटनेस क्लब) - Single Source of Truth Configuration
 */

export interface GymConfig {
  name: string;
  hindiName: string;
  tagline: string;
  phoneDisplay: string;
  phoneTel: string;
  whatsAppNumber: string;
  whatsAppUrl: string;
  address: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  googleMapsProfileUrl: string;
  googleMapsDirectionsUrl: string;
  rating: number;
  reviewCount: number;
}

export const gymConfig: GymConfig = {
  name: "Royal Fitness Club",
  hindiName: "रॉयल फिटनेस क्लब",
  tagline: "Stronger Body. Sharper Mind. Better You.",
  phoneDisplay: "097206 51869",
  phoneTel: "+919720651869",
  whatsAppNumber: "919720651869",
  whatsAppUrl: `https://wa.me/919720651869?text=${encodeURIComponent("Hello Royal Fitness Club, I would like to know more about your gym membership.")}`,
  address: "CPW3+W5G, Bulandshahr Road, Sikandrabad, Uttar Pradesh 203205",
  coordinates: {
    lat: 28.4473246,
    lng: 77.7029599,
  },
  googleMapsProfileUrl: "https://www.google.com/maps/place/Royal+fitness+club/@28.4473363,77.6648426,14z/data=!4m22!1m15!4m14!1m6!1m2!1s0x390cbd43d3874e97:0x8f51d6d0e271ad53!2sRoyal+fitness+club,+CPW3%2BW5G,+Bulandshahr+Rd,+Sikandrabad,+Uttar+Pradesh+203205!2m2!1d77.7029599!2d28.4473246!1m6!1m2!1s0x390cbd43d3874e97:0x8f51d6d0e271ad53!2sRoyal+fitness+club,+CPW3%2BW5G,+Bulandshahr+Rd,+Sikandrabad,+Uttar+Pradesh+203205!2m2!1d77.7029599!2d28.4473246!3m5!1s0x390cbd43d3874e97:0x8f51d6d0e271ad53!8m2!3d28.4473246!4d77.7029599!16s%2Fg%2F11mwsh1mnw?hl=en-US&entry=ttu&g_ep=EgoyMDI2MTAxNC4wIKXMDSoASAFQAw%3D%3D",
  googleMapsDirectionsUrl: "https://www.google.com/maps/dir/?api=1&destination=28.4473246,77.7029599",
  rating: 4.5,
  reviewCount: 29,
};

export interface MembershipPlan {
  id: string;
  name: string;
  price: string;
  cadence: string;
  description: string;
  ctaText: string;
  dropdownValue: string;
  featured?: boolean;
  isTrial?: boolean;
}

export const membershipPlans: MembershipPlan[] = [
  {
    id: "monthly",
    name: "Monthly Membership",
    price: "₹700",
    cadence: "/ month",
    description: "Flexible monthly access to help you build consistency and work towards your fitness goals.",
    ctaText: "Enquire Now",
    dropdownValue: "Monthly Membership — ₹700/month",
    featured: false,
  },
  {
    id: "yearly",
    name: "Yearly Membership",
    price: "₹8,000",
    cadence: "/ year",
    description: "Make fitness part of your lifestyle with a year of commitment to your goals.",
    ctaText: "Enquire Now",
    dropdownValue: "Yearly Membership — ₹8,000/year",
    featured: true,
  },
  {
    id: "trial",
    name: "2 Days Free Trial",
    price: "₹0",
    cadence: "/ 2 days",
    description: "Experience the gym, explore the training environment, and take your first step towards your fitness journey.",
    ctaText: "Claim Free Trial",
    dropdownValue: "2 Days Free Trial",
    featured: false,
    isTrial: true,
  },
];

import facilityStrengthTraining from '../assets/images/facility_strength_training_1792228369449.jpg';
import facilityFreeWeightsRack from '../assets/images/facility_free_weights_rack_1792230629757.jpg';
import facilityTreadmillsCardio from '../assets/images/facility_treadmills_cardio_1792230628690.jpg';
import facilityTrainerGuidance from '../assets/images/facility_trainer_guidance_1792230629967.jpg';

export interface Facility {
  id: string;
  title: string;
  description: string;
  image: string;
  fallbackImage: string;
  tag: string;
}

export const facilitiesData: Facility[] = [
  {
    id: "strength-training",
    title: "Strength Training",
    description: "Build strength, develop consistency, and work towards your fitness goals with focused resistance training.",
    image: facilityStrengthTraining,
    fallbackImage: "/images/facility_strength_training_1792228369449.jpg",
    tag: "Resistance & Form",
  },
  {
    id: "free-weights-area",
    title: "Free Weights Area",
    description: "Make every repetition count with a focused approach to weight-based training.",
    image: facilityFreeWeightsRack,
    fallbackImage: "/images/facility_free_weights_rack_1792230629757.jpg",
    tag: "Dumbbells & Barbells",
  },
  {
    id: "cardio-workouts",
    title: "Cardio Workouts",
    description: "Keep moving, challenge your endurance, and make cardio part of your fitness routine.",
    image: facilityTreadmillsCardio,
    fallbackImage: "/images/facility_treadmills_cardio_1792230628690.jpg",
    tag: "Stamina & Conditioning",
  },
  {
    id: "personal-training",
    title: "Personal Training",
    description: "Explore a more focused approach to training and work towards your individual fitness goals.",
    image: facilityTrainerGuidance,
    fallbackImage: "/images/facility_trainer_guidance_1792230629967.jpg",
    tag: "Targeted Coaching",
  },
];

export interface ReviewItem {
  id: number;
  author: string;
  rating: number;
  text: string;
  subtext?: string;
  subtext2?: string;
  age: string;
  isNew?: boolean;
}

export const genuineGoogleReviews: ReviewItem[] = [
  {
    id: 1,
    author: "Krishna Verma",
    rating: 5,
    text: "Best gym in sikandrabad",
    subtext: "Gaurav bhaiya is very good and honest person ❤️🔥💪💪",
    age: "3 years ago",
  },
  {
    id: 2,
    author: "Deepanshu Saini",
    rating: 5,
    text: "That gym has more equipments...",
    subtext: "Very fantastic Gym",
    age: "5 years ago",
  },
  {
    id: 3,
    author: "jatin sharma",
    rating: 5,
    text: "mast gym hai or person bhe aache hai",
    age: "4 years ago",
  },
  {
    id: 4,
    author: "mayank gola",
    rating: 5,
    text: "Good gym with reasonable fee in SIKANDRABAd",
    age: "4 years ago",
  },
  {
    id: 5,
    author: "Prashant Bhati",
    rating: 5,
    text: "Best in sikandrabad",
    subtext: "All machines are available",
    subtext2: "Be on your time",
    age: "5 years ago",
  },
  {
    id: 6,
    author: "Baby Saini",
    rating: 5,
    text: "Very nice Gym",
    age: "5 years ago",
  },
  {
    id: 7,
    author: "Aakash Teotia",
    rating: 5,
    text: "Perfect gym in our city❤️",
    age: "4 years ago",
  },
  {
    id: 8,
    author: "Ankit Chauhan",
    rating: 5,
    text: "A good gym for fitness lovers🔥.",
    age: "3 years ago",
  },
  {
    id: 9,
    author: "YASH SHARMA",
    rating: 5,
    text: "Good gym",
    age: "4 years ago",
  },
  {
    id: 10,
    author: "AR GAMER FF",
    rating: 5,
    text: "Nice gym",
    age: "4 years ago",
  },
  {
    id: 11,
    author: "Jitender saini",
    rating: 5,
    text: "Good",
    age: "4 years ago",
  },
  {
    id: 12,
    author: "Sunny Kumar",
    rating: 5,
    text: "Good",
    age: "5 years ago",
  },
  {
    id: 13,
    author: "Manav Kumar",
    rating: 5,
    text: "Hi good gym and good fitness",
    age: "6 days ago",
    isNew: true,
  },
];
