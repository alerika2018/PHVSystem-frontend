import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Layout } from './components/layout/Layout';
import { Login } from './pages/auth/Login';
import { Dashboard } from './pages/dashboard/Dashboard';
import { StoresPage } from './pages/catalogs/StoresPage';
import { ArtistsPage } from './pages/catalogs/ArtistsPage';
import { PaintingsPage } from './pages/catalogs/PaintingsPage';
import { CaptureClassesPage } from './pages/classes/CaptureClassesPage';
import { InventoryCountPage } from './pages/inventory/InventoryCountPage';
import { PayrollPage } from './pages/payroll/PayrollPage';
import { PrivatePartiesPage } from './pages/privateParties/PrivatePartiesPage';
import { StudioChecklistPage } from './pages/supervision/StudioChecklistPage';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: 1000 * 60 * 5, // 5 minutes cache
    },
  },
});

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();
  if (isLoading) {
    return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', color: '#7C2855' }}>Loading PHV System...</div>;
  }
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
};

export const App: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />
            
            <Route path="/" element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }>
              <Route index element={<Dashboard />} />
              
              {/* Catalogs */}
              <Route path="catalogs/stores" element={<StoresPage />} />
              <Route path="catalogs/artists" element={<ArtistsPage />} />
              <Route path="catalogs/paintings" element={<PaintingsPage />} />
              <Route path="catalogs/products" element={<StoresPage />} />
              <Route path="catalogs/surfaces" element={<PaintingsPage />} />

              {/* Artist Operations */}
              <Route path="classes/capture" element={<CaptureClassesPage />} />
              <Route path="classes/history" element={<CaptureClassesPage />} />
              <Route path="artists/bonuses" element={<ArtistsPage />} />

              {/* Physical Inventory */}
              <Route path="inventory/count" element={<InventoryCountPage />} />
              <Route path="inventory/review" element={<InventoryCountPage />} />

              {/* Private Parties */}
              <Route path="private-parties" element={<PrivatePartiesPage />} />
              <Route path="private-parties/new" element={<PrivatePartiesPage />} />

              {/* Payroll */}
              <Route path="payroll" element={<PayrollPage />} />
              <Route path="payroll/notifications" element={<PayrollPage />} />

              {/* Supervision & Admin */}
              <Route path="supervision/checklist" element={<StudioChecklistPage />} />
              <Route path="supervision/photos" element={<StudioChecklistPage />} />
              <Route path="admin/users" element={<ArtistsPage />} />
              <Route path="admin/permissions" element={<StoresPage />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </QueryClientProvider>
  );
};

export default App;
