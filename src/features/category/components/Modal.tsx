import { CategoryForm } from './CategoryForm';
import { EditCategoryForm } from './EditCategoryForm';
import { useSearchParams } from 'react-router-dom';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  mood: 'add' | 'edit';
}
export function Modal({ isOpen, onClose, mood }: Props) {
  const [searchParams, setSearchParams] = useSearchParams();

  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {' '}
      {/* Dark Backdrop - click to close */}{' '}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={() => {
          onClose();
          searchParams.delete('id'); // نحذف الـ id
          setSearchParams(searchParams); // نحدّث الـ URL
        }}
      />{' '}
      {/* Modal Box */}{' '}
      <div className="relative bg-white rounded-2xl shadow-xl max-w-md w-full mx-4 p-6">
        {' '}
        {/* Header */}{' '}
        <div className="flex items-center justify-between mb-6">
          {' '}
          <h2 className="text-lg font-semibold text-gray-900">
            {' '}
            {mood === 'add' ? 'add' : 'edit'}{' '}
          </h2>{' '}
          <button
            onClick={() => {
              onClose();
              searchParams.delete('id'); // نحذف الـ id
              setSearchParams(searchParams); // نحدّث الـ URL
            }}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg"
          >
            {' '}
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {' '}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />{' '}
            </svg>{' '}
          </button>{' '}
        </div>{' '}
        {/* Form - closes modal on success */}{' '}
        {mood === 'add' && <CategoryForm onClose={onClose} />}{' '}
        {mood === 'edit' && <EditCategoryForm onClose={onClose} />}{' '}
      </div>{' '}
    </div>
  );
}
