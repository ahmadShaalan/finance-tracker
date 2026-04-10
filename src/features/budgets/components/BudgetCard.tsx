import { useNavigate } from 'react-router-dom';
import type { BudgetProgress } from '../types/budgets.types';
import useBudgetStore from '../store/budgetStor';

interface Props {
  progress: BudgetProgress;
  onEdit: () => void;
  onDelete: () => void;
}

export function BudgetCard({ progress, onEdit, onDelete }: Props) {
  const navigate = useNavigate();
  const setOpen = useBudgetStore((state) => state.setOpen);

  const { budget, spent, remaining, percentage, status } = progress;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const statusStyles = {
    on_track: {
      bar: 'bg-green-500',
      text: 'text-green-600',
      bg: 'bg-green-50',
    },
    warning: {
      bar: 'bg-yellow-500',
      text: 'text-yellow-600',
      bg: 'bg-yellow-50',
    },
    over: {
      bar: 'bg-red-500',
      text: 'text-red-600',
      bg: 'bg-red-50',
    },
  };

  const styles = statusStyles[status];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 ${styles.bg} rounded-xl flex items-center justify-center`}
          >
            <svg
              className={`w-5 h-5 ${styles.text}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
              />
            </svg>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">
              {budget.categories.name}
            </h3>
            <p className="text-sm text-gray-500">Monthly budget</p>
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => {
              navigate(`/budgets?id=${budget.id}`);
              onEdit();
              setOpen('edit');
            }}
            className="p-2 cursor-pointer text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
              />
            </svg>
          </button>
          <button
            onClick={onDelete}
            className="p-2 cursor-pointer text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Progress */}
      <div className="space-y-2">
        <div className="flex items-baseline justify-between">
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-bold text-gray-900">
              {formatCurrency(spent)}
            </span>
            <span className="text-gray-400">/</span>
            <span className="text-gray-500">
              {formatCurrency(budget.amount)}
            </span>
          </div>
          <span className={`text-sm font-medium ${styles.text}`}>
            {percentage.toFixed(0)}%
          </span>
        </div>

        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
          <div
            className={`h-full ${styles.bar} rounded-full`}
            style={{ width: `${Math.min(percentage, 100)}%` }}
          />
        </div>

        <div className="flex items-center justify-between text-sm">
          {status === 'over' ? (
            <span className="text-red-600 font-medium">
              Over by {formatCurrency(Math.abs(remaining))}
            </span>
          ) : (
            <span className="text-gray-500">
              {formatCurrency(remaining)} remaining
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
