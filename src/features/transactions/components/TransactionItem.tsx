import { useNavigate } from 'react-router-dom';
import type { Transaction } from '../types/transactions.types';

interface TransactionItemProps {
  transaction: Transaction;
  setTransactionItem: (transaction: Transaction) => void;
}

export function TransactionItem({
  transaction,
  setTransactionItem,
}: TransactionItemProps) {
  const navigate = useNavigate();

  return (
    <li className="p-4 hover:bg-gray-50 transition-colors">
      <div className="flex items-center justify-between">
        {/* Left side: Title and details */}
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-gray-900 truncate">
            {transaction?.title}
          </p>
          <p className="text-sm text-gray-500 mt-0.5">
            {new Date(transaction?.date).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })}
            {/* {transaction?.description && (
              <span className="ml-2">• {transaction?.description}</span>
            )} */}
            <span className="ml-2">• {transaction?.description}</span>
          </p>
        </div>

        {/* Right side: Amount and actions */}
        <div className="flex items-center gap-4">
          <span
            className={`text-sm font-semibold ${
              transaction?.type === 'income' ? 'text-green-600' : 'text-red-600'
            }`}
          >
            {transaction?.type === 'income' ? '+' : '-'}$
            {transaction?.amount.toLocaleString()}
          </span>

          {/* Action buttons */}
          <div className="flex items-center gap-1">
            <button
              className="p-2 text-gray-400 cursor-pointer hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              title="Edit"
              onClick={() => navigate(`/transactions/edit/${transaction?.id}`)}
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
            <button
              className="p-2 text-gray-400 cursor-pointer hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              title="Delete"
              onClick={() => setTransactionItem(transaction)}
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
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </li>
  );
}
