import { create } from 'zustand';

interface ModalState {
  isOpen: boolean;
  mood: 'add' | 'edit';

  setOpen: (mood: 'add' | 'edit') => void;
  setClose: () => void;
}

const useModalStore = create<ModalState>((set) => ({
  isOpen: false,
  mood: 'add',

  setOpen: (mood) =>
    set({
      isOpen: true,
      mood,
    }),

  setClose: () =>
    set({
      isOpen: false,
    }),
}));

export default useModalStore;
