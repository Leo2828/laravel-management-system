import { Routes, Route } from 'react-router-dom';

import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import BoardsPage from '../pages/BoardsPage';
import NotFoundPage from '../pages/NotFoundPage';
import BoardPage from '../pages/BoardPage';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/users/:username/boards" element={<BoardsPage />} />
      <Route path="/boards/:id/:name" element={<BoardPage />} />

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}