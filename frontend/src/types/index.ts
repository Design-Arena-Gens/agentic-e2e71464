export interface User {
  _id: string;
  name: string;
  email: string;
  age?: number;
  gender?: 'male' | 'female' | 'other';
  profile?: UserProfile;
}

export interface UserProfile {
  height: number;
  weight: number;
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active';
  diseases: string[];
  updatedAt?: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface DailyStat {
  _id: string;
  user: string;
  date: string;
  waterIntake?: number;
  calories?: number;
  sleepHours?: number;
  weight?: number;
  notes?: string;
}

export interface HealthSummary {
  healthScore: number;
  latest: DailyStat | null;
  history: DailyStat[];
  profile?: UserProfile;
}

export interface Food {
  _id: string;
  name: string;
  description: string;
  benefits: string[];
  nutrients: string[];
  ingredients: string[];
  diseases: string[];
  isFeatured: boolean;
  image?: string;
}

export interface Remedy {
  _id: string;
  title: string;
  description: string;
  use: string;
  diseases: string[];
}
