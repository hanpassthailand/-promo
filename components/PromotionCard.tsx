import React from 'react';
import { Link } from 'react-router-dom';
import type { Promotion } from '../types';

interface PromotionCardProps {
  promotion: Promotion;
}

const PromotionCard: React.FC<PromotionCardProps> = ({ promotion }) => {
  return (
    <Link to={`/promotion/${promotion.id}`} className="block group" aria-label={promotion.title}>
      <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
        <div className="overflow-hidden">
            <img 
                src={promotion.imageUrl} 
                alt="" 
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" 
                aria-hidden="true"
            />
        </div>
        <div className="p-5 flex-grow flex flex-col">
          <h3 className="font-semibold text-gray-800 text-base mb-3 flex-grow leading-snug">{promotion.title}</h3>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-2 mt-auto pt-2">
            {promotion.tags.map((tag, index) => (
              <span key={index} className="text-gray-500 text-xs font-medium border border-gray-200 bg-gray-50 rounded px-2 py-1 whitespace-nowrap">
                {tag}
              </span>
            ))}
             <span className="text-sm text-gray-400 ml-auto whitespace-nowrap pl-2">{promotion.endDate}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default PromotionCard;