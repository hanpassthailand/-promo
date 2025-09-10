import React, { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PROMOTIONS } from '../constants';

const PromotionDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  
  const promotion = useMemo(() => {
      return PROMOTIONS.find(p => p.id === Number(id));
  }, [id]);

  if (!promotion) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-center px-4 bg-gray-100">
        <h2 className="text-2xl font-bold text-gray-700 mb-4">프로모션을 찾을 수 없습니다.</h2>
        <Link to="/" className="px-6 py-2 bg-purple-600 text-white font-semibold rounded-lg shadow-md hover:bg-purple-700 transition-colors">
          목록으로 돌아가기
        </Link>
      </div>
    );
  }

  // Replace placeholder src with actual placeholder images
  const processedHtml = promotion.contentHtml.replace(/src="\/placeholder\/(\d+)"/g, (match, p1) => {
    const seed = `detail${promotion.id}_${p1}`;
    return `src="https://picsum.photos/seed/${seed}/1200/900"`;
  });

  return (
    <div className="bg-gray-100 min-h-screen py-12 sm:py-16">
       <div className="max-w-5xl mx-auto px-4">
          <div className="mb-8">
              <Link to="/" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 font-semibold transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  이벤트 목록
              </Link>
          </div>
      
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="p-8 sm:p-12">
                  <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
                      {promotion.title}
                  </h1>
                  <div className="mt-4 flex items-center gap-4 text-sm text-gray-500 border-b border-gray-200 pb-6 mb-8">
                       <span><strong>상태:</strong> {promotion.status === 'ongoing' ? '진행중' : '종료됨'}</span>
                       <span><strong>종료일:</strong> {promotion.endDate}</span>
                   </div>
              </div>

              <div className="px-8 sm:px-12 pb-12">
                 <div 
                   className="content-viewer" 
                   dangerouslySetInnerHTML={{ __html: processedHtml }}
                 />
              </div>
          </div>
          
          <div className="mt-12 text-center">
              <Link to="/" className="px-8 py-3 bg-purple-600 text-white font-bold rounded-full shadow-lg hover:bg-purple-700 transition-all duration-300 transform hover:scale-105">
                  목록으로 돌아가기
              </Link>
          </div>
       </div>
    </div>
  );
};

export default PromotionDetailPage;