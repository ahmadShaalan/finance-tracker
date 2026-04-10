import ReactDOM from 'react-dom/client';

type ToastType = 'success' | 'error';

interface ToastOptions {
  message: string;
  type?: ToastType;
  duration?: number;
}

export const toast = ({
  message,
  type = 'success',
  duration = 3000,
}: ToastOptions) => {
  const container = document.createElement('div');
  document.body.appendChild(container);

  const root = ReactDOM.createRoot(container);

  const bgColor = type === 'success' ? 'bg-green-500' : 'bg-red-500';

  const ToastComponent = () => (
    <div
      className={`fixed bottom-5 right-5 px-6 py-3 rounded-xl shadow-lg text-white ${bgColor}`}
    >
      {message}
    </div>
  );

  root.render(<ToastComponent />);

  setTimeout(() => {
    root.unmount();
    document.body.removeChild(container);
  }, duration);
};
