
export enum Gender {
  Male = 'Masculino',
  Female = 'Feminino',
  Other = 'Outro'
}

export interface UserProfile {
  name: string;
  email: string;
  age: number;
  gender: Gender;
  height: number; // in cm
  currentWeight: number; // in kg
  targetWeight: number; // in kg
  medications: string; // "None" or text
  conditions: string; // "None" or text
  dietaryRestrictions: string; // "None" or text
  sleepHours: number;
  customAvatarUrl?: string; // For user uploaded photo
  isAdmin?: boolean; // New flag for Master User
}

export interface Meal {
  name: string;
  time: string;
  items: string[];
  calories: number;
}

export interface DailyDiet {
  day: string; // "Domingo", "Segunda", etc.
  meals: Meal[];
}

export interface DietPlan {
  dailyCalories: number;
  weeksToGoal: number;
  monthlyLossEstimate: string; // e.g., "3-4 kg"
  weeklySchedule: DailyDiet[]; // Changed from single day meals to weekly schedule
  advice: string;
}

export interface Exercise {
  name: string;
  duration: string; // e.g., "30 mins" or "3x12"
  description: string;
  visualPrompt: string; // English description for image generation
  youtubeQuery: string; // Search term for YouTube
  imageBase64?: string; // Cache for the generated image
  generationFailed?: boolean; // UI flag for failed generation
}

// New interface for daily workout routine within a weekly plan
export interface DailyWorkoutRoutine {
  day: string;
  exercises: Exercise[];
}

// Updated WorkoutPlan to handle weekly schedule
export interface WeeklyWorkoutPlan {
  focusArea: string;
  location: string; // "Academia", "Casa", "Ao Ar Livre"
  schedule: DailyWorkoutRoutine[];
  createdAt: number; // Timestamp to manage persistence
  isPermanent?: boolean; // If true, the plan does not expire after 7 days
}

export interface FoodAnalysis {
  foodName: string;
  estimatedCalories: number;
  isHealthy: boolean;
  macronutrients: {
    protein: string;
    carbs: string;
    fat: string;
  };
  advice: string;
}

// --- New Interfaces for Professionals ---

export interface ProfessionalProfile {
  id: string;
  name: string;
  role: 'Personal Trainer' | 'Nutricionista' | 'Médico';
  specialty: string;
  registry: string; // CRM, CRN, CREF
  photoUrl: string;
  price?: number;
  availableDates: string[];
}

export interface MedicalRecord {
  id: string;
  date: string;
  type: 'Diagnóstico' | 'Receituário' | 'Exame' | 'Consulta';
  title: string;
  description: string;
  doctorName: string;
  fileUrl?: string; // Mock URL for PDF/Image
}
