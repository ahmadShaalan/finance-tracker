import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import type { TransactionType } from '../types/transactions.types';
import useAuthStore from '../../auth/store/authStore';
import { useAddTransaction } from '../services/addTransaction';
import { useGetCategories } from '../../category/services/getCategories';

interface TransactionFormInputs {
  title: string;
  amount: number;
  type: TransactionType;
  category_id: string;
  date: string;
  description?: string;
}

export function TransactionForm() {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const createMutation = useAddTransaction();
  const { data: categories } = useGetCategories();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<TransactionFormInputs>({
    defaultValues: {
      type: 'expense',
      category_id: '',
      date: new Date().toISOString().split('T')[0],
    },
  });

  const selectedType = watch('type');

  // Filter categories based on selected type
  const filteredCategories =
    categories?.filter((c) => c.type === selectedType) || [];

  const onSubmit = async (data: TransactionFormInputs) => {
    if (!user) return;

    try {
      await createMutation.mutateAsync({
        user_id: user.id,
        title: data.title,
        amount: Number(data.amount),
        type: data.type,
        category_id: data.category_id,
        date: data.date,
        description: data.description || undefined,
      });
      navigate('/transactions');
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {/* Transaction Type Toggle */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Type
        </label>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setValue('type', 'expense')}
            className={`flex-1 py-2.5 px-4 text-sm font-semibold rounded-xl border-2 transition-all ${
              selectedType === 'expense'
                ? 'bg-red-50 border-red-500 text-red-700'
                : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
            }`}
          >
            Expense
          </button>
          <button
            type="button"
            onClick={() => setValue('type', 'income')}
            className={`flex-1 py-2.5 px-4 text-sm font-semibold rounded-xl border-2 transition-all ${
              selectedType === 'income'
                ? 'bg-green-50 border-green-500 text-green-700'
                : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
            }`}
          >
            Income
          </button>
        </div>
        <input type="hidden" {...register('type')} />
      </div>

      {/* Category Field */}
      <div>
        <label
          htmlFor="category"
          className="block text-sm font-semibold text-gray-700 mb-1.5"
        >
          Category
        </label>
        <select
          id="category"
          {...register('category_id', {
            required: 'category is required',
          })}
          className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
        >
          <option value="">No category</option>
          {filteredCategories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
        {filteredCategories.length === 0 && (
          <p className="mt-1 text-sm text-gray-500">
            No {selectedType} categories yet.{' '}
            <a href="/categories" className="text-blue-600 hover:underline">
              Create one
            </a>
          </p>
        )}

        {errors.category_id && (
          <p className="mt-1 text-sm text-red-500">
            {errors.category_id.message}
          </p>
        )}
      </div>

      {/* Title Field */}
      <div>
        <label
          htmlFor="title"
          className="block text-sm font-semibold text-gray-700 mb-1.5"
        >
          Title
        </label>
        <input
          id="title"
          type="text"
          placeholder="e.g., Groceries, Salary, Electric Bill"
          {...register('title', { required: 'Title is required' })}
          className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
        />
        {errors.title && (
          <p className="mt-1 text-sm text-red-500">{errors.title.message}</p>
        )}
      </div>

      {/* Amount Field */}
      <div>
        <label
          htmlFor="amount"
          className="block text-sm font-semibold text-gray-700 mb-1.5"
        >
          Amount
        </label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
            $
          </span>
          <input
            id="amount"
            type="number"
            step="0.01"
            min="0"
            placeholder="0.00"
            {...register('amount', {
              required: 'Amount is required',
              min: { value: 0.01, message: 'Amount must be greater than 0' },
            })}
            className="w-full pl-8 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          />
        </div>
        {errors.amount && (
          <p className="mt-1 text-sm text-red-500">{errors.amount.message}</p>
        )}
      </div>

      {/* Date Field */}
      <div>
        <label
          htmlFor="date"
          className="block text-sm font-semibold text-gray-700 mb-1.5"
        >
          Date
        </label>
        <input
          id="date"
          type="date"
          {...register('date', { required: 'Date is required' })}
          className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
        />
        {errors.date && (
          <p className="mt-1 text-sm text-red-500">{errors.date.message}</p>
        )}
      </div>

      {/* Description Field */}
      <div>
        <label
          htmlFor="description"
          className="block text-sm font-semibold text-gray-700 mb-1.5"
        >
          Description{' '}
          <span className="text-gray-400 font-normal">(optional)</span>
        </label>
        <textarea
          id="description"
          rows={3}
          placeholder="Add any notes..."
          {...register('description')}
          className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm resize-none focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={createMutation.isPending}
        className="w-full py-2.5 px-4 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {createMutation.isPending ? 'Creating...' : 'Add Transaction'}
      </button>
    </form>
  );
}
