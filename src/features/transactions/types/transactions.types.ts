export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: number;
  user_id: string;
  category_id?: string;
  title: string;
  amount: number;
  type: TransactionType;
  date: string;
  description?: string;
}

export interface CreateTransaction {
  user_id: string;
  type: TransactionType;
  title: string;
  amount: number;
  date: string;
  description?: string;
  category_id: string;
}
