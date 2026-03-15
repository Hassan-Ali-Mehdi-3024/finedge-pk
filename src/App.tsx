import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MainLayout } from '@/components/layout/MainLayout';
import { DashboardPage } from '@/pages/DashboardPage';
import { TransfersPage } from '@/pages/TransfersPage';
import { CardsPage } from '@/pages/CardsPage';
import { AccountsPage } from '@/pages/AccountsPage';
import { BillsPage } from '@/pages/BillsPage';
import { ProductsPage } from '@/pages/ProductsPage';
import { SettingsPage } from '@/pages/SettingsPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="transfers" element={<TransfersPage />} />
          <Route path="cards" element={<CardsPage />} />
          <Route path="accounts" element={<AccountsPage />} />
          <Route path="bills" element={<BillsPage />} />
          <Route path="products" element={<ProductsPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
