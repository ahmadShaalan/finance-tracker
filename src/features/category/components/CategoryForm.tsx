import { useForm } from 'react-hook-form';
import type { CategoryType } from '../types/categories.types';
import { useAddCategory } from '../services/addCategory';
import useAuthStore from '../../auth/store/authStore';

interface CategoryFormInputs {
  name: string;
  type: CategoryType;
}

interface CategoryFormProps {
  onClose: () => void;
}

export function CategoryForm({ onClose }: CategoryFormProps) {
  const user = useAuthStore((state) => state.user);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<CategoryFormInputs>({
    defaultValues: {
      type: 'expense',
    },
  });

  const { mutateAsync: addCategory, isPending } = useAddCategory();

  const onSubmit = async (data: CategoryFormInputs) => {
    if (!user) return;

    try {
      await addCategory({ ...data, user_id: user?.id });
      onClose();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
      {/* Name Input */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1.5">
          Category Name
        </label>
        <input
          type="text"
          {...register('name', { required: 'name is required' })}
          placeholder="e.g., Groceries, Salary"
          className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:bg-white focus:border-blue-500"
        />
        {errors.name && (
          <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
        )}
      </div>

      {/* Type Buttons */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Type
        </label>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setValue('type', 'expense')}
            className={`flex-1 cursor-pointer py-2.5 px-4 text-sm font-semibold rounded-xl border-2 ${
              watch('type') === 'expense'
                ? 'bg-red-50 border-red-500 text-red-700'
                : 'bg-white border-gray-200 text-gray-600'
            }`}
          >
            Expense
          </button>
          <button
            type="button"
            onClick={() => setValue('type', 'income')}
            className={`flex-1 cursor-pointer py-2.5 px-4 text-sm font-semibold rounded-xl border-2 ${
              watch('type') === 'income'
                ? 'bg-green-50 border-green-500 text-green-700'
                : 'bg-white border-gray-200 text-gray-600'
            }`}
          >
            Income
          </button>
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting || isPending}
        className="w-full cursor-pointer py-2.5 px-4 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {isSubmitting || isPending ? (
          <>
            <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            Adding...
          </>
        ) : (
          'Add Category'
        )}
      </button>
    </form>
  );
}
