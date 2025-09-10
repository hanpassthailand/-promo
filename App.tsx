
import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import PromotionListPage from './components/PromotionListPage';
import PromotionDetailPage from './components/PromotionDetailPage';

const App: React.FC = () => {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<PromotionListPage />} />
        <Route path="/promotion/:id" element={<PromotionDetailPage />} />
      </Routes>
    </HashRouter>
  );
};

export default App;
