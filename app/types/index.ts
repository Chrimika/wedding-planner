export interface WeddingDetails {
  coupleNames: string;
  weddingDate: string;
  guestCount: number;
  budget: number;
  venue: string;
  style: 'traditional' | 'modern' | 'mixed';
  religion: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  category: TaskCategory;
  priority: 'high' | 'medium' | 'low';
  completed: boolean;
  dueDate: string;
  estimatedCost?: number;
  isPremium?: boolean;
}

export interface BudgetItem {
  id: string;
  category: string;
  item: string;
  estimatedCost: number;
  actualCost?: number;
  paid: boolean;
  vendor?: string;
  notes?: string;
}

export interface Reminder {
  id: string;
  taskId: string;
  title: string;
  date: string;
  completed: boolean;
}

export type TaskCategory = 
  | 'venue'
  | 'catering'
  | 'decoration'
  | 'photography'
  | 'music'
  | 'attire'
  | 'invitations'
  | 'transportation'
  | 'legal'
  | 'honeymoon';

export type Language = 'en' | 'fr';