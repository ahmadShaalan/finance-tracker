import { useNavigate } from 'react-router-dom';
import { TransactionList } from '../components/TransactionsList';
import Button from '../../../shared/components/Button';

export function TransactionsPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Transactions</h1>
            <p className="text-gray-500 mt-1">Track your income and expenses</p>
          </div>
          {/* <button
            onClick={() => navigate('/transactions/new')}
            className="px-4 py-2.5 cursor-pointer bg-blue-600 text-white text-sm font-semibold rounded-xl shadow-sm hover:bg-blue-700 transition-colors"
          >
            Add Transaction
          </button> */}

          <Button onClick={() => navigate('/transactions/new')}>
            Add Transaction
          </Button>
        </div>

        {/* Transaction List */}
        <TransactionList />
      </div>
    </div>
  );
}
