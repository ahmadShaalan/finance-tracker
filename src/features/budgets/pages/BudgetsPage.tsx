import { BudgetList } from '../components/BudgetList';
import { Modal } from '../components/Modal';
import { useBudgetProgress } from '../hooks/useBudgetProgress';
import { useDeleteBudget } from '../services/deleteBudget';
import { toast } from '../../../shared/components/Toast';
import useBudgetStore from '../store/budgetStor';

export function BudgetsPage() {
  const { data: progress, isLoading } = useBudgetProgress();
  const { mutateAsync: deleteBudget } = useDeleteBudget();

  const isOpen = useBudgetStore((state) => state.isOpen);
  const mood = useBudgetStore((state) => state.mood);
  const setOpen = useBudgetStore((state) => state.setOpen);
  const setClose = useBudgetStore((state) => state.setClose);

  if (isLoading) {
    return <div className="p-6">Loading...</div>;
  }

  function handleEdit(budget: any) {
    // Will implement in Wire Edit lesson
    console.log('Edit:', budget);
  }

  async function handleDelete(id: string) {
    try {
      await deleteBudget(id);
      toast({
        message: 'Budget deleted successfully',
      });
    } catch (error) {
      toast({
        message: `${error}` || 'something went wrong',
        type: 'error',
      });
      console.log(error);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Budgets</h1>
          <p className="text-sm text-gray-500">
            Track your monthly spending limits
          </p>
        </div>
        <button
          onClick={() => setOpen('add')}
          className="px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700"
        >
          Add Budget
        </button>
      </div>

      <BudgetList
        progress={progress}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <Modal isOpen={isOpen} onClose={() => setClose()} type={mood} />
    </div>
  );
}
