import { useDeleteTransaction } from '../services/deleteTransaction';
import { useGetTransactions } from '../services/getTransactions';
import { TransactionItem } from './TransactionItem';
import type { Transaction } from '../types/transactions.types';
import { toast } from '../../../shared/components/Toast';
import { ConfirmModal } from '../../../shared/components/ConfirmModal';
import { useState } from 'react';

export function TransactionList() {
  const { data: transactions, isLoading, isError } = useGetTransactions();
  const { mutateAsync: deleteTransaction, isPending } = useDeleteTransaction();
  const [transactionItem, setTransactionItem] = useState<Transaction | null>(
    null,
  );

  const deleteTransactionHandler = async () => {
    if (!transactionItem) return;

    try {
      await deleteTransaction(transactionItem?.id);
      setTransactionItem(null);
      toast({
        message: 'Transaction deleted successfully',
      });
    } catch (error) {
      toast({
        message: `${error}` || 'something went wrong',
        type: 'error',
      });
      console.log(error);
    }
  };

  const handleDeleteCancel = () => {
    setTransactionItem(null);
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12">
        <div className="flex items-center justify-center gap-3">
          <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-500">Loading transactions...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (isError) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-red-100 p-12">
        <div className="text-center">
          <p className="text-red-600 font-medium">
            Failed to load transactions
          </p>
        </div>
      </div>
    );
  }

  // Empty state
  if (transactions?.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12">
        <p className="text-center text-gray-500">
          No transactions yet. Add your first one!
        </p>
      </div>
    );
  }

  // Transaction list
  return (
    <>
      <ConfirmModal
        isOpen={transactionItem !== null}
        title="Delete Transaction"
        message={`Are you sure you want to delete?`}
        confirmLabel="Delete"
        isLoading={isPending}
        onConfirm={deleteTransactionHandler}
        onCancel={handleDeleteCancel}
      />

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <ul className="divide-y divide-gray-100">
          {transactions?.map((transaction) => (
            <TransactionItem
              key={transaction.id}
              transaction={transaction}
              setTransactionItem={setTransactionItem}
            />
          ))}
        </ul>
      </div>
    </>
  );
}
