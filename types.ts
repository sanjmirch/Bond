export interface Ingredient {
  name: string;
  amount: number;
  unit: string;
  isGarnish?: boolean;
}

export interface Drink {
  id: string;
  name: string;
  film: string;
  description: string;
  ingredients: Ingredient[];
  instructions: string[];
  glassware: string;
  imageUrl: string;
  stepImages?: string[];
}

export interface ShoppingItem {
  category: string;
  item: string;
  quantity: string;
  notes: string;
}

export interface BudgetOption {
  originalItem: string;
  alternativeItem: string;
  costSaving: string;
  note: string;
}

export interface ShoppingListResponse {
  items: ShoppingItem[];
  estimatedCost: string;
  prepTips: string[];
  budgetAnalysis: string;
  alternatives: BudgetOption[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export enum AppView {
  MENU = 'MENU',
  PLANNER = 'PLANNER'
}