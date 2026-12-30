export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  experience: string;
  fee: number;
  image: string;
}

export interface Hospital {
  id: string;
  name: string;
  location: string;
  rating: number;
  reviews: number;
  image: string;
  description: string;
  specialties: string[];
  doctors: Doctor[];
  emergency: boolean;
}
