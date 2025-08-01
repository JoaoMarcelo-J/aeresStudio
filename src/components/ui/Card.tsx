import React from 'react';

interface CardProps {
  image: string;
  title: string;
  description: string;
  className?: string;
}

const Card: React.FC<CardProps> = ({ image, title, description, className = '' }) => {
  return (
    <div className={` rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 ${className}`}>
      <div className="relative h-60 overflow-hidden">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-semibold text-white mb-3">{title}</h3>
        <p className="text-[#9EABB8] leading-relaxed">{description}</p>
      </div>
    </div>
  );
};

export default Card; 