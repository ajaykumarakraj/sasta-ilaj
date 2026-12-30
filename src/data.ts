import type { Hospital } from "./types";

export const hospitals: Hospital[] = [
  {
    id: "city-care",
    name: "City Care Multispeciality Hospital",
    location: "Civil Lines, Aligarh, Uttar Pradesh",
    rating: 4.8,
    reviews: 286,
    image: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1200&q=85",
    description: "A sample multispeciality hospital profile with outpatient, diagnostic and emergency care information.",
    specialties: ["Cardiology", "Orthopedics", "Neurology", "General Medicine"],
    emergency: true,
    doctors: [
      { id: "d1", name: "Dr. Ananya Sharma", specialty: "Cardiology", experience: "12 years", fee: 700, image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=500&q=80" },
      { id: "d2", name: "Dr. Rahul Verma", specialty: "Orthopedics", experience: "9 years", fee: 600, image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=500&q=80" }
    ]
  },
  {
    id: "wellness-medical",
    name: "Wellness Medical Centre",
    location: "Ramghat Road, Aligarh, Uttar Pradesh",
    rating: 4.6,
    reviews: 194,
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=85",
    description: "A sample medical centre profile focused on family medicine and diagnostics.",
    specialties: ["General Medicine", "Pediatrics", "Dermatology"],
    emergency: false,
    doctors: [
      { id: "d3", name: "Dr. Meera Gupta", specialty: "Pediatrics", experience: "8 years", fee: 500, image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=500&q=80" }
    ]
  },
  {
    id: "advanced-heart",
    name: "Advanced Heart & Care Hospital",
    location: "Marris Road, Aligarh, Uttar Pradesh",
    rating: 4.7,
    reviews: 152,
    image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=1200&q=85",
    description: "A sample specialist hospital profile. Verify all provider details before publishing.",
    specialties: ["Cardiology", "General Medicine"],
    emergency: true,
    doctors: [
      { id: "d4", name: "Dr. Kabir Singh", specialty: "Cardiology", experience: "15 years", fee: 800, image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=500&q=80" }
    ]
  }
];
