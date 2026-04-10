import type { Category } from '../types/categories.types';
import { useNavigate } from 'react-router-dom';

interface CategoryItemProps {
  category: Category;
  deleteCategory: (id: string) => void;
  isLoading: boolean;
  setOpen: () => void;
}

export function CategoryItem({
  category,
  deleteCategory,
  isLoading,
  setOpen,
}: CategoryItemProps) {
  const navigate = useNavigate();

  const handleEdit = (id: string) => {
    navigate(`/categories?id=${id}`);
  };

  return (
    <li className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
      {/* Category Name */}
      <span className="text-sm font-medium text-gray-900">{category.name}</span>

      {/* Buttons */}
      <div className="flex gap-1">
        {/* Edit Button */}
        <button
          onClick={() => {
            setOpen();
            handleEdit(category.id);
          }}
          className="p-1.5 cursor-pointer text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg"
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
              d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
            />
          </svg>
        </button>

        {/* Delete Button */}
        <button
          onClick={() => deleteCategory(category.id)}
          disabled={isLoading}
          className="p-1.5 cursor-pointer text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg 
             disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {isLoading ? (
            <span className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin"></span>
          ) : (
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
          )}
        </button>
      </div>
    </li>
  );
}
