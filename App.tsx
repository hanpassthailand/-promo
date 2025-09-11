
import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import PromotionListPage from './components/PromotionListPage';
import PromotionDetailPage from './components/PromotionDetailPage';
import ScrollToTop from './components/ScrollToTop';

const App: React.FC = () => {
  return (
    <HashRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<PromotionListPage />} />
        <Route path="/promotion/:id" element={<PromotionDetailPage />} />
      </Routes>
    </HashRouter>
  );
};

export default App;