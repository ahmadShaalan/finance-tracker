// Budget from database
export interface Budget {
  id: string;
  user_id: string;
  category_id: string;
  amount: number;
  period: 'monthly';
  created_at: string;
  updated_at: string;
}

// Budget with category info (from join)
export interface BudgetWithCategory extends Budget {
  categories: {
    id: string;
    name: string;
    type: 'income' | 'expense';
  };
}

// For creating a budget
export interface CreateBudget {
  user_id: string;
  category_id: string;
  amount: number;
}

// Budget progress (calculated)
export interface BudgetProgress {
  budget: BudgetWithCategory;
  spent: number;
  remaining: number;
  percentage: number;
  status: 'on_track' | 'warning' | 'over';
}
