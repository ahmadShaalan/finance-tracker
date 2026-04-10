import { useForm } from 'react-hook-form';
import { useGetCategories } from '../../category/services/getCategories';
import { useAddBudget } from '../services/addBudget';
import type { CreateBudget } from '../types/budgets.types';
import useAuthStore from '../../auth/store/authStore';
import { useGetBudgetById } from '../services/getBudgetById';
import { useSearchParams } from 'react-router-dom';
import { useEffect } from 'react';
import { toast } from '../../../shared/components/Toast';
import { useEditBudget } from '../services/editBudget';

interface Props {
  onSuccess?: () => void;
  onCancel: () => void;
  type: 'edit' | 'add';
}

export function BudgetForm({ onSuccess, onCancel, type }: Props) {
  const user = useAuthStore((state) => state.user);

  const { data: categories } = useGetCategories();
  const createBudget = useAddBudget();
  const [searchParams] = useSearchParams();

  const id = searchParams.get('id')!;

  const { data: budget, isLoading } = useGetBudgetById(id);

  const { mutateAsync: editBudget, isPending } = useEditBudget();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateBudget>({
    defaultValues: {
      category_id: '',
      amount: 0,
    },
  });

  // Only expense categories can have budgets
  const expenseCategories =
    categories?.filter((c) => c.type === 'expense') || [];

  useEffect(() => {
    if (type === 'edit') {
      console.log('type', type);

      reset({
        category_id: budget?.category_id,
        amount: budget?.amount,
      });
    } else {
      console.log('else type', type);

      reset({
        category_id: '',
        amount: 0,
      });
    }
  }, [budget, reset, type]);

  async function onSubmit(data: CreateBudget) {
    if (!user) {
      return;
    }

    const editBudgetPayload = {
      ...data,
      user_id: user?.id,
    };

    try {
      if (type === 'add') {
        await createBudget.mutateAsync(
          { ...data, user_id: user?.id },
          {
            onSuccess: () => {
              onSuccess?.();
            },
          },
        );
      } else {
        editBudget(
          {
            data: editBudgetPayload,
            id,
          },
          {
            onSuccess: () => {
              onSuccess?.();
            },
          },
        );
      }
    } catch (error) {
      console.log(error);
      toast({
        message: `${error}` || 'something went wrong',
        type: 'error',
      });
    }
  }

  if (isLoading) {
    return (
      <div className="space-y-5 animate-pulse">
        {/* Name */}
        <div>
          <div className="h-4 w-32 bg-gray-200 rounded mb-2"></div>
          <div className="h-10 w-full bg-gray-200 rounded-xl"></div>
        </div>

        {/* Type */}
        <div>
          <div className="h-4 w-20 bg-gray-200 rounded mb-2"></div>
          <div className="flex gap-2">
            <div className="flex-1 h-10 bg-gray-200 rounded-xl"></div>
            <div className="flex-1 h-10 bg-gray-200 rounded-xl"></div>
          </div>
        </div>

        {/* Button */}
        <div className="h-10 w-full bg-gray-200 rounded-xl"></div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Category Select */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Category
        </label>
        <select
          {...register('category_id', { required: 'Please select a category' })}
          className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="">Select a category</option>
          {expenseCategories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
        {errors.category_id && (
          <p className="mt-1 text-sm text-red-500">
            {errors.category_id.message}
          </p>
        )}
        {expenseCategories.length === 0 && (
          <p className="mt-1 text-sm text-yellow-600">
            All expense categories have budgets.
          </p>
        )}
      </div>

      {/* Amount Input */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Monthly Limit
        </label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
            $
          </span>
          <input
            type="number"
            step="0.01"
            min="0"
            placeholder="500"
            {...register('amount', {
              required: 'Please enter an amount',
              valueAsNumber: true,
              min: { value: 0.01, message: 'Amount must be greater than 0' },
            })}
            className="w-full pl-8 pr-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        {errors.amount && (
          <p className="mt-1 text-sm text-red-500">{errors.amount.message}</p>
        )}
      </div>

      {/* Period (Read-only) */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Period
        </label>
        <div className="px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-700">
          Monthly
        </div>
        <p className="mt-1 text-sm text-gray-500">
          Budget resets at the start of each month
        </p>
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 px-4 py-2.5 border border-gray-200 text-gray-700 font-medium rounded-xl hover:bg-gray-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={createBudget.isPending || isPending}
          className="flex-1 px-4 py-2.5 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 disabled:opacity-50"
        >
          {type === 'add' && 'Create Budget'}
          {type === 'edit' && 'Edit Budget'}
        </button>
      </div>
    </form>
  );
}
