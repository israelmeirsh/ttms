import type { FC, ReactNode } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { LoginPage } from './pages/LoginPage';
import { BoardPage } from './pages/BoardPage';
import { useAuthStore } from './stores/auth.store';

const Protected: FC<{ children: ReactNode }> = ({ children }) => {
  const token = useAuthStore((s) => s.token);
  return token ? <>{children}</> : <Navigate to="/login" replace />;
};

export const App: FC = () => (
  <Routes>
    <Route path="/login" element={<LoginPage />} />
    <Route
      path="/boards/:teamId"
      element={
        <Protected>
          <BoardPage />
        </Protected>
      }
    />
    <Route path="*" element={<Navigate to="/login" replace />} />
  </Routes>
);
