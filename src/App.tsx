import { Route, Routes } from 'react-router-dom';
import RegisterPage from './features/auth/pages/RegisterPage';
import LoginPage from './features/auth/pages/LoginPage';
import DashboardPage from './features/dashboard/pages/DashboardPage';
import HomePage from './features/home/pages/HomePage';
import { ProtectedRoute } from './routes/ProtectedRoute';
import { DashboardLayout } from './layout/dashboard/DashboardLayout';
import { TransactionsPage } from './features/transactions/pages/TransactionsPage';
import AddTransactionPage from './features/transactions/pages/AddTransactionPage';
import EditTransactionPage from './features/transactions/pages/EditTransactionPage';
import { CategoriesPage } from './features/category/pages/CategoryPage';
import { BudgetsPage } from './features/budgets/pages/BudgetsPage';

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<HomePage />} />

        <Route element={<ProtectedRoute />}>
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<DashboardPage />} />

            <Route path="/transactions" element={<TransactionsPage />} />
            <Route path="/transactions/new" element={<AddTransactionPage />} />
            <Route
              path="/transactions/edit/:id"
              element={<EditTransactionPage />}
            />

            <Route path="/categories" element={<CategoriesPage />} />

            <Route path="/budgets" element={<BudgetsPage />} />
          </Route>
        </Route>
      </Routes>
    </>
  );
};

export default App;
