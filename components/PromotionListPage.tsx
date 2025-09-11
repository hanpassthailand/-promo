import React, { useState, useMemo } from 'react';
import type { Promotion } from '../types';
import { PROMOTIONS } from '../constants';
import PromotionCard from './PromotionCard';

type Tab = 'ongoing' | 'ended';

const PromotionListPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('ongoing');

  const filteredPromotions = useMemo(() => {
    return PROMOTIONS.filter(p => p.status === activeTab);
  }, [activeTab]);

  const TabButton = ({ tab, children }: { tab: Tab; children: React.ReactNode }) => (
    <button
      onClick={() => setActiveTab(tab)}
      className={`py-4 px-8 text-xl font-bold transition-colors duration-300 focus:outline-none relative ${
        activeTab === tab
          ? 'text-purple-700'
          : 'text-gray-400 hover:text-gray-700'
      }`}
      aria-current={activeTab === tab ? 'page' : undefined}
    >
      {children}
      {activeTab === tab && (
        <span className="absolute bottom-0 left-0 w-full h-1 bg-purple-700"></span>
      )}
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-100">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex justify-center border-b border-gray-200">
          <TabButton tab="ongoing">โปรโมชั่นเดือนนี้</TabButton>
          <TabButton tab="ended">ขั้นตอนการใช้งานต่างๆ</TabButton>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredPromotions.length > 0 ? (
            filteredPromotions.map((promotion: Promotion) => (
              <PromotionCard key={promotion.id} promotion={promotion} />
            ))
          ) : (
            <div className="col-span-full text-center py-16">
               <p className="text-gray-500 text-lg">표시할 이벤트가 없습니다.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default PromotionListPage;