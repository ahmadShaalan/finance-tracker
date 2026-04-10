import { useParams } from 'react-router-dom';
import EditTransactionForm from '../components/EditTransactionForm';
import { useGetTransactionById } from '../services/getTransactionById';
import { useEditTransaction } from '../services/editTransaction';

const EditTransactionPage = () => {
  const { id } = useParams();

  const { data: transaction, isLoading, isError } = useGetTransactionById(id!);
  const { mutateAsync: editTransaction } = useEditTransaction();

  if (!id) {
    return null;
  }

  if (isLoading) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12">
        <div className="flex items-center justify-center gap-3">
          <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-500">Loading transaction...</p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-red-100 p-12 text-center">
        <p className="text-red-600 font-medium">Failed to load transaction</p>
      </div>
    );
  }

  return (
    <>
      {!isLoading && !isError && transaction && (
        <EditTransactionForm
          transaction={transaction}
          editTransaction={editTransaction}
          transactionId={id}
        />
      )}
    </>
  );
};

export default EditTransactionPage;
