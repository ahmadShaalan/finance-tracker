import { useForm } from 'react-hook-form';
import type { CategoryType } from '../types/categories.types';
import { useGetCategoryById } from '../services/getCategoryById';
import { useSearchParams } from 'react-router-dom';
import { useEffect } from 'react';
import { useEditCategory } from '../services/editCategory';
import useAuthStore from '../../auth/store/authStore';

interface EditCategoryFormInputs {
  name: string;
  type: CategoryType;
}

interface EditCategoryFormProps {
  onClose: () => void;
}

export function EditCategoryForm({ onClose }: EditCategoryFormProps) {
  const [searchParams] = useSearchParams();
  const id = searchParams.get('id')!;
  const user = useAuthStore((state) => state.user);

  const { data: category, isLoading } = useGetCategoryById(id!);
  const { mutateAsync: editCategory, isPending } = useEditCategory();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EditCategoryFormInputs>();

  useEffect(() => {
    if (category) {
      reset({
        name: category.name,
        type: category.type,
      });
    }
  }, [category, reset]);

  const onSubmit = async (data: EditCategoryFormInputs) => {
    if (!user) {
      return;
    }

    try {
      const payload = {
        ...data,
        user_id: user?.id,
      };

      await editCategory({ data: payload, id });
      onClose();
    } catch (error) {
      console.log(error);
    }
  };

  if (!category || isLoading) {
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
            Editing...
          </>
        ) : (
          'Edit Category'
        )}
      </button>
    </form>
  );
}
