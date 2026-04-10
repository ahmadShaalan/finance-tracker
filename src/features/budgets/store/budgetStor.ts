import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

interface BudgetState {
  isOpen: boolean;
  mood: 'add' | 'edit';

  setOpen: (mood: 'add' | 'edit') => void;
  setClose: () => void;
}

const useBudgetStore = create<BudgetState>()(
  devtools(
    (set) => ({
      isOpen: false,
      mood: 'add',

      setOpen: (mood) =>
        set(
          {
            isOpen: true,
            mood,
          },
          false,
          'setOpen', // 👈 اسم الأكشن
        ),

      setClose: () =>
        set(
          {
            isOpen: false,
          },
          false,
          'setClose', // 👈 مهم
        ),
    }),
    {
      name: 'budget-store', // 👈 اسم يظهر في DevTools
    },
  ),
);

export default useBudgetStore;
