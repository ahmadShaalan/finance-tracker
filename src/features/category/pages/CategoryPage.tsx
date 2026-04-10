import { CategoryList } from '../components/CategoryList';
import { useGetCategories } from '../services/getCategories';
import { Modal } from '../components/Modal';
import useModalStore from '../store/modalStore';

export function CategoriesPage() {
  const { data: categories, isLoading, isError } = useGetCategories();

  const isOpen = useModalStore((state) => state.isOpen);
  const mood = useModalStore((state) => state.mood);
  const setOpen = useModalStore((state) => state.setOpen);
  const setClose = useModalStore((state) => state.setClose);

  if (isLoading) {
    return <div className="p-6">Loading...</div>;
  }

  if (isError) {
    return <div className="p-6">Error loading categories</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Categories</h1>
            <p className="text-gray-500 mt-1">Organize your transactions</p>
          </div>
          <button
            onClick={() => setOpen('add')}
            className="px-4 cursor-pointer py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700"
          >
            Add Category
          </button>
        </div>

        {/* Two Columns */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="w-full">
            <CategoryList type="income" categories={categories ?? []} />
          </div>
          <div className="w-full">
            <CategoryList type="expense" categories={categories ?? []} />
          </div>
        </div>

        {/* modal */}

        <Modal isOpen={isOpen} onClose={setClose} mood={mood} />
      </div>
    </div>
  );
}
