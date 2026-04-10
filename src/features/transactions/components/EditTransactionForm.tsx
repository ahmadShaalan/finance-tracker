import { useForm } from 'react-hook-form';
import Button from '../../../shared/components/Button';
import type {
  CreateTransaction,
  Transaction,
  TransactionType,
} from '../types/transactions.types';
import { useNavigate } from 'react-router-dom';
import useAuthStore from '../../auth/store/authStore';

interface EditTransactionFormInputs {
  type: TransactionType;
  title: string;
  amount: number;
  date: string;
  description?: string;
  category_id: string;
}

interface EditTransactionFormProps {
  transaction: Transaction;
  transactionId: string;
  editTransaction: ({
    transaction,
    id,
  }: {
    transaction: CreateTransaction;
    id: string;
  }) => Promise<Transaction>;
}

const EditTransactionForm = ({
  transaction,
  editTransaction,
  transactionId,
}: EditTransactionFormProps) => {
  const user = useAuthStore((state) => state.user);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { isSubmitting, errors },
  } = useForm<EditTransactionFormInputs>({
    defaultValues: {
      type: transaction.type,
      title: transaction.title,
      amount: transaction.amount,
      date: transaction.date.split('T')[0],
      description: transaction.description ?? '',
    },
  });

  const navigate = useNavigate();

  const onSubmit = async (data: EditTransactionFormInputs) => {
    if (!user) return;

    try {
      await editTransaction({
        transaction: {
          ...data,
          user_id: user?.id,
        },
        id: transactionId,
      });
      navigate('/transactions');
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
      {/* Transaction Type Toggle */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Type
        </label>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setValue('type', 'expense')}
            className={`flex-1 cursor-pointer py-2.5 px-4 text-sm font-semibold rounded-xl border-2 transition-all ${
              watch('type') === 'expense'
                ? 'bg-red-50 border-red-500 text-red-700'
                : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
            }`}
          >
            Expense
          </button>
          <button
            type="button"
            onClick={() => setValue('type', 'income')}
            className={`flex-1 py-2.5 cursor-pointer px-4 text-sm font-semibold rounded-xl border-2 transition-all ${
              watch('type') === 'income'
                ? 'bg-green-50 border-green-500 text-green-700'
                : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
            }`}
          >
            Income
          </button>{' '}
        </div>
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
          {...register('title', {
            required: 'title is required',
          })}
          placeholder="e.g., Groceries, Salary, Electric Bill"
          className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
        />
        {errors.title && (
          <p className="mt-1 text-sm text-red-500">{errors.title.message}</p>
        )}{' '}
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
            {...register('amount', {
              required: 'amount is required',
            })}
            step="0.01"
            min="0"
            placeholder="0.00"
            className="w-full pl-8 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          />
          {errors.amount && (
            <p className="mt-1 text-sm text-red-500">{errors.amount.message}</p>
          )}{' '}
        </div>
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
          {...register('date', {
            required: 'date is required',
          })}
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
          {...register('description')}
          placeholder="Add any notes..."
          className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm resize-none focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
        />
      </div>

      <Button type="submit" disabled={isSubmitting} className="w-full">
        Edit Transaction
      </Button>
    </form>
  );
};

export default EditTransactionForm;
