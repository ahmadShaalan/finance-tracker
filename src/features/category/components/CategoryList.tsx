import { useDeleteCategory } from '../services/deleteCategory';
import useModalStore from '../store/modalStore';
import type { Category, CategoryType } from '../types/categories.types';
import { CategoryItem } from './CategoryItem';

interface CategoryListProps {
  type: CategoryType;
  categories: Category[];
}

export function CategoryList({ type, categories }: CategoryListProps) {
  const {
    mutateAsync: deleteCategory,
    isPending,
    variables: categoryId,
  } = useDeleteCategory();

  const setOpen = useModalStore((state) => state.setOpen);

  const filteredCategory = categories.filter((category) => {
    return category.type === type;
  });

  return (
    <div
      className={`rounded-2xl p-4 border ${
        type === 'income'
          ? 'bg-green-50 border-green-100'
          : 'bg-red-50 border-red-100'
      }`}
    >
      {/* Title */}
      <h2
        className={`text-sm font-semibold mb-3 ${
          type === 'income' ? 'text-green-800' : 'text-red-800'
        }`}
      >
        {type === 'income' ? 'Income' : 'Expense'}
      </h2>

      {/* List of Categories */}
      <ul className="space-y-1 max-h-[300px] overflow-y-auto ">
        {filteredCategory.map((category) => {
          return (
            <CategoryItem
              category={category}
              key={category.id}
              deleteCategory={deleteCategory}
              isLoading={isPending && categoryId === category.id}
              setOpen={() => setOpen('edit')}
            />
          );
        })}
      </ul>
    </div>
  );
}
