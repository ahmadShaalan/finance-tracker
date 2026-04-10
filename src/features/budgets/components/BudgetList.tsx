import type {
  BudgetProgress,
  BudgetWithCategory,
} from '../types/budgets.types';
import { BudgetCard } from './BudgetCard';

interface Props {
  progress: BudgetProgress[];
  onEdit: (budget: BudgetWithCategory) => void;
  onDelete: (id: string) => void;
}

export function BudgetList({ progress, onEdit, onDelete }: Props) {
  if (progress.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">
          No budgets yet. Create your first budget!
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {progress.map((p) => (
        <BudgetCard
          key={p.budget.id}
          progress={p}
          onEdit={() => onEdit(p.budget)}
          onDelete={() => onDelete(p.budget.id)}
        />
      ))}
    </div>
  );
}
