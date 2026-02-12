
import React, { useState } from 'react';
import { LandListing } from '../types';

// --- Ícones ---
const LocationPinIcon: React.FC<{className?: string}> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
  </svg>
);

const ShareIcon: React.FC<{className?: string}> = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M7.217 10.907a2.25 2.25 0 100 2.186m0-2.186c.18.324.287.696.287 1.093 0 .397-.107.77-.287 1.093m0-2.186l9.566-5.314m-9.566 7.5l9.566 5.314m0 0a2.25 2.25 0 103.935 2.186 2.25 2.25 0 00-3.935-2.186zm0-12.814a2.25 2.25 0 103.933-2.185 2.25 2.25 0 00-3.933 2.185z" />
  </svg>
);

const CheckIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
    </svg>
);


export const LandCard: React.FC<{ listing: LandListing; navigateTo: (page: string, landId: number) => void; }> = ({ listing, navigateTo }) => {
  const [copied, setCopied] = useState(false);

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    const url = `${window.location.origin}${window.location.pathname}?landId=${listing.id}`;
    
    navigator.clipboard.writeText(url).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    }).catch(err => {
        console.error('Failed to copy: ', err);
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col h-full group transform hover:-translate-y-2 transition-all duration-300 relative">
      
      {/* Botão de Compartilhar */}
      <button
            onClick={handleShare}
            className="absolute top-3 right-3 z-20 w-10 h-10 flex items-center justify-center bg-white/90 backdrop-blur-sm rounded-full shadow-md text-slate-500 hover:text-emerald-600 hover:bg-white transition-all transform hover:scale-110 focus:outline-none group/btn"
            title="Copiar link"
        >
            {copied ? <CheckIcon className="w-5 h-5 text-emerald-500" /> : <ShareIcon className="w-5 h-5" />}
            
            {/* Tooltip */}
            <div className={`absolute right-full mr-3 top-1/2 -translate-y-1/2 px-2 py-1 bg-slate-800 text-white text-xs rounded shadow-lg pointer-events-none transition-opacity duration-200 whitespace-nowrap ${copied ? 'opacity-100' : 'opacity-0 group-hover/btn:opacity-100'}`}>
                {copied ? 'Link Copiado!' : 'Compartilhar'}
                {/* Seta do tooltip */}
                <div className="absolute top-1/2 right-0 translate-x-1 -translate-y-1/2 border-4 border-transparent border-l-slate-800"></div>
            </div>
      </button>

      <div className="relative">
        <img 
            src={listing.images[0] || listing.imageUrl} 
            alt={listing.title} 
            className="w-full h-48 object-cover cursor-pointer"
            loading="lazy"
            onClick={() => navigateTo('land-details', listing.id)}
        />
        {/* Título movido para o corpo do card para melhor visibilidade */}
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <h3 
            className="text-lg md:text-xl font-bold text-slate-900 mb-2 leading-tight hover:text-emerald-600 transition-colors cursor-pointer line-clamp-2"
            onClick={() => navigateTo('land-details', listing.id)}
        >
            {listing.title}
        </h3>

        <div className="flex items-center text-slate-500 mb-3">
          <LocationPinIcon className="w-5 h-5 mr-2 text-emerald-500 flex-shrink-0" />
          <span className="text-sm font-medium">{listing.location}</span>
        </div>
        <div className="mb-4">
          {listing.tags.map(tag => (
            <span key={tag} className="inline-block bg-emerald-100 text-emerald-800 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded-full">
              {tag}
            </span>
          ))}
        </div>
        <div className="flex-grow">
          <ul className="text-sm text-slate-600 space-y-1 mb-4">
            {listing.features.slice(0, 3).map(feature => (
              <li key={feature} className="flex items-center truncate">
                <span className="w-1 h-1 bg-slate-400 rounded-full mr-2"></span>
                {feature}
              </li>
            ))}
          </ul>
        </div>
        <div className="border-t border-slate-200 pt-4 mt-auto">
          <p className="text-2xl font-extrabold text-slate-800 mb-4 text-center">{listing.price}</p>
          <button
            onClick={() => navigateTo('land-details', listing.id)}
            className="w-full text-center font-bold rounded-full shadow-lg transform hover:scale-105 transition-all duration-300 ease-in-out px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white"
          >
            Ver Detalhes
          </button>
        </div>
      </div>
    </div>
  );
};
