export interface Country {
  id: string;
  name: string;
  continent: string;
  region: string;
  flag: string;
  description: string;
  cuisineDescription: string;
  famousDishes: string[];
  cookingStyles: string[];
  keyIngredients: string[];
  dishCount: number;
  imageUrl?: string;
}

export interface Recipe {
  id: string;
  title: string;
  alternativeNames: string[];
  country: string;
  continent: string;
  region: string;
  courseType: CourseType;
  cuisineType: string;
  description: string;
  culturalHistory: string;
  ingredients: Ingredient[];
  steps: string[];
  techniques: string[];
  difficulty: Difficulty;
  prepTime: number;
  cookTime: number;
  servings: number;
  nutrition: Nutrition;
  dietTags: DietTag[];
  cookingMethod: CookingMethod[];
  tips: string[];
  variations: string[];
  similarDishes: string[];
  imageEmoji: string;
  imageUrl?: string;
  videoTutorialUrl?: string;
  videoTutorialTitle?: string;
  platingTips?: string[];
  winePairing?: string[];
  chefSecrets?: string[];
}

export interface Ingredient {
  name: string;
  amount: string;
  unit: string;
  notes?: string;
}

export interface Nutrition {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
}

export interface IngredientEntry {
  id: string;
  name: string;
  scientificName: string;
  category: IngredientCategory;
  description: string;
  flavorProfile: string[];
  texture: string;
  nutrition: Nutrition;
  culinaryUses: string[];
  culturalUses: string[];
  seasonality: string;
  storage: string;
  substitutes: string[];
  pairings: string[];
  regions: string[];
}

export interface Technique {
  id: string;
  name: string;
  category: TechniqueCategory;
  difficulty: Difficulty;
  description: string;
  tools: string[];
  steps: string[];
  tips: string[];
  relatedRecipes: string[];
  scienceExplanation: string;
  videoUrl?: string;
  videoTitle?: string;
}

export interface Course {
  id: string;
  title: string;
  level: Difficulty;
  category: string;
  description: string;
  lessons: Lesson[];
  duration: string;
  skills: string[];
}

export interface Lesson {
  id: string;
  title: string;
  content: string;
  keyPoints: string[];
  practiceRecipes: string[];
  quiz: QuizQuestion[];
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface MealPlan {
  id: string;
  name: string;
  days: MealDay[];
}

export interface MealDay {
  day: string;
  breakfast: string;
  lunch: string;
  dinner: string;
  snacks: string[];
}

export interface UserProgress {
  recipesCompleted: string[];
  techniquesLearned: string[];
  coursesCompleted: string[];
  badges: Badge[];
  skillLevel: number;
  xp: number;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt?: string;
}

export type CourseType =
  | "starter"
  | "soup"
  | "salad"
  | "main"
  | "side"
  | "street_food"
  | "snack"
  | "dessert"
  | "bread"
  | "sauce"
  | "drink"
  | "condiment";

export type Difficulty = "beginner" | "intermediate" | "advanced" | "professional";

export type DietTag =
  | "halal"
  | "vegetarian"
  | "vegan"
  | "gluten-free"
  | "keto"
  | "paleo"
  | "low-carb"
  | "dairy-free"
  | "nut-free";

export type CookingMethod =
  | "baking"
  | "frying"
  | "grilling"
  | "roasting"
  | "braising"
  | "steaming"
  | "fermenting"
  | "smoking"
  | "sous_vide"
  | "boiling"
  | "sauteing"
  | "stewing"
  | "poaching"
  | "deep_frying"
  | "stir_frying"
  | "raw";

export type IngredientCategory =
  | "meat"
  | "poultry"
  | "seafood"
  | "vegetable"
  | "grain"
  | "dairy"
  | "legume"
  | "fruit"
  | "nut"
  | "spice"
  | "herb"
  | "oil"
  | "sweetener"
  | "condiment";

export type TechniqueCategory =
  | "fundamental"
  | "knife_skills"
  | "heat_methods"
  | "baking_pastry"
  | "preservation"
  | "advanced"
  | "molecular"
  | "plating";
