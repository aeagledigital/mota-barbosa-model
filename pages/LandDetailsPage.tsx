
import React, { useState, useEffect } from 'react';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { createLandWhatsAppLink, WHATSAPP_PHONE_NUMBER } from '../constants';
import { LandListing } from '../types';

// Icons for details page
const LocationIcon: React.FC<{className?: string}> = ({className}) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.828 0l-4.243-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
);

const ChevronLeft: React.FC<{className?: string}> = ({className}) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
  </svg>
);

const ChevronRight: React.FC<{className?: string}> = ({className}) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
  </svg>
);

const formatShortAddress = (fullAddress: string): string => {
  const parts = fullAddress.split(',');
  if (parts.length < 3) {
    return fullAddress;
  }
  const street = parts[0].trim();
  const city = parts[1].trim();
  const statePart = parts[2].trim();
  const stateMatch = statePart.match(/-\s*([A-Z]{2})$/);
  const state = stateMatch ? stateMatch[1] : '';

  if (state) {
    return `${street}, ${city} - ${state}`;
  }

  return `${street}, ${city}`;
};

const LandDetailsPage: React.FC<{ landListings: LandListing[]; landId: number; navigateTo: (page: string) => void }> = ({ landListings, landId, navigateTo }) => {
  const land = landListings.find(l => l.id === landId);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  // Reset image index when land changes
  useEffect(() => {
    setCurrentImageIndex(0);
  }, [landId]);

  if (!land) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold">Terreno não encontrado.</h2>
        <button onClick={() => navigateTo('home')} className="mt-4 text-emerald-600 font-semibold">
          Voltar para a página inicial
        </button>
      </div>
    );
  }

  const landWhatsAppLink = createLandWhatsAppLink(land.title);
  const mapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(land.fullAddress)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  const images = land.images && land.images.length > 0 ? land.images : [land.imageUrl];
  const totalImages = images.length;

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % totalImages);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + totalImages) % totalImages);
  };

  // Helper indices for the carousel visualization
  const prevIndex = (currentImageIndex - 1 + totalImages) % totalImages;
  const nextIndex = (currentImageIndex + 1) % totalImages;

  // Touch handlers for mobile swipe
  const handleTouchStart = (e: React.TouchEvent) => setTouchStart(e.targetTouches[0].clientX);
  const handleTouchMove = (e: React.TouchEvent) => setTouchEnd(e.targetTouches[0].clientX);
  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;
    if (isLeftSwipe) nextImage();
    if (isRightSwipe) prevImage();
    setTouchStart(0);
    setTouchEnd(0);
  };

  const scrollToTop = () => {
     window.scrollTo({ top: 0, behavior: 'smooth' });
  };


  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-slate-50">
       <div className="mb-6 flex items-center justify-between">
            <button 
              onClick={() => navigateTo('all-lands')} 
              className="text-emerald-600 font-semibold hover:text-emerald-800 transition-colors text-lg flex items-center"
            >
              <span className="mr-2 text-2xl">&larr;</span> Voltar
            </button>
            <span className="text-slate-400 text-sm font-medium hidden sm:block">Ref: {land.code}</span>
        </div>
      
      {/* Interactive Carousel Section */}
      <div className="relative w-full h-[300px] sm:h-[400px] md:h-[500px] mb-8 group select-none">
        
        {/* Background Blur Effect */}
        <div 
            className="absolute inset-0 bg-cover bg-center opacity-30 blur-2xl transition-all duration-700 rounded-3xl"
            style={{ backgroundImage: `url(${images[currentImageIndex]})` }}
        />

        <div 
            className="relative h-full w-full overflow-hidden rounded-xl bg-slate-200 shadow-xl border border-white/20"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
        >
            <div className="w-full h-full flex items-center justify-center relative perspective-1000">
                
                {/* Previous Image */}
                {totalImages > 1 && (
                    <div 
                        className="absolute left-0 w-[15%] md:w-[20%] h-full z-10 cursor-pointer hidden sm:flex items-center justify-start overflow-hidden opacity-60 hover:opacity-90 transition-all duration-300"
                        onClick={prevImage}
                    >
                         <div className="relative w-full h-[80%] transform -translate-x-1/4 rounded-r-xl overflow-hidden shadow-lg border-y border-r border-white/20">
                            <img src={images[prevIndex]} alt="Anterior" className="w-full h-full object-cover filter brightness-75 hover:brightness-100 transition-all" />
                            <div className="absolute inset-0 bg-black/20 hover:bg-transparent transition-colors" />
                         </div>
                    </div>
                )}

                {/* Main Image */}
                <div className="relative w-full sm:w-[80%] md:w-[70%] h-full z-20 transition-all duration-500 ease-out transform scale-100 shadow-2xl">
                    <img 
                        src={images[currentImageIndex]} 
                        alt={`${land.title} - Foto ${currentImageIndex + 1}`} 
                        className="w-full h-full object-cover sm:rounded-xl shadow-2xl bg-slate-300" 
                    />
                    
                    {totalImages > 1 && (
                        <>
                            <button 
                                onClick={(e) => { e.stopPropagation(); prevImage(); }}
                                className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-emerald-600 text-white p-2 rounded-full backdrop-blur-sm transition-all shadow-lg border border-white/20"
                            >
                                <ChevronLeft className="w-6 h-6 sm:w-8 sm:h-8" />
                            </button>
                            <button 
                                onClick={(e) => { e.stopPropagation(); nextImage(); }}
                                className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-emerald-600 text-white p-2 rounded-full backdrop-blur-sm transition-all shadow-lg border border-white/20"
                            >
                                <ChevronRight className="w-6 h-6 sm:w-8 sm:h-8" />
                            </button>
                        </>
                    )}

                    <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-md text-white text-xs sm:text-sm font-medium px-3 py-1.5 rounded-full border border-white/10 shadow-lg">
                        {currentImageIndex + 1} / {totalImages} fotos
                    </div>
                </div>

                {/* Next Image */}
                 {totalImages > 1 && (
                    <div 
                        className="absolute right-0 w-[15%] md:w-[20%] h-full z-10 cursor-pointer hidden sm:flex items-center justify-end overflow-hidden opacity-60 hover:opacity-90 transition-all duration-300"
                        onClick={nextImage}
                    >
                        <div className="relative w-full h-[80%] transform translate-x-1/4 rounded-l-xl overflow-hidden shadow-lg border-y border-l border-white/20">
                            <img src={images[nextIndex]} alt="Próxima" className="w-full h-full object-cover filter brightness-75 hover:brightness-100 transition-all" />
                             <div className="absolute inset-0 bg-black/20 hover:bg-transparent transition-colors" />
                        </div>
                    </div>
                 )}

            </div>
        </div>

        {totalImages > 1 && (
            <div className="flex justify-center space-x-2 mt-4 sm:hidden">
                {images.map((_, idx) => (
                    <button
                        key={idx}
                        onClick={() => setCurrentImageIndex(idx)}
                        className={`w-2 h-2 rounded-full transition-all ${
                            idx === currentImageIndex ? 'bg-emerald-600 w-6' : 'bg-slate-300'
                        }`}
                    />
                ))}
            </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Column */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Title and Location */}
          <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-100">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 mb-2">{land.title}</h2>
            <p className="text-xl text-emerald-600 font-semibold mb-4">{land.location}</p>
            <div className="flex items-start text-slate-500 bg-slate-50 p-3 rounded-lg">
              <LocationIcon className="w-5 h-5 mr-2 flex-shrink-0 mt-0.5 text-emerald-500" />
              <span className="text-sm font-medium">{formatShortAddress(land.fullAddress)}</span>
            </div>
          </div>

          {/* Details */}
          <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-100">
            <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center">
                <span className="w-1 h-8 bg-emerald-500 rounded-full mr-3"></span>
                Detalhes do Imóvel
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 text-center">
              <div className="p-4 bg-emerald-50/50 rounded-xl border border-emerald-100 hover:border-emerald-300 transition-colors">
                <span className="text-2xl sm:text-3xl font-extrabold text-emerald-600 block mb-1">{land.area}</span>
                <span className="text-xs sm:text-sm text-slate-500 font-bold uppercase tracking-wide">Área Total</span>
              </div>
              <div className="p-4 bg-emerald-50/50 rounded-xl border border-emerald-100 hover:border-emerald-300 transition-colors">
                <span className="text-xl sm:text-2xl font-bold text-emerald-600 block mb-1 mt-1">{land.solarPosition}</span>
                <span className="text-xs sm:text-sm text-slate-500 font-bold uppercase tracking-wide">Posição Solar</span>
              </div>
              <div className="p-4 bg-emerald-50/50 rounded-xl border border-emerald-100 hover:border-emerald-300 transition-colors">
                <span className="text-xl sm:text-2xl font-bold text-emerald-600 block mb-1 mt-1">{land.propertyType}</span>
                <span className="text-xs sm:text-sm text-slate-500 font-bold uppercase tracking-wide">Tipo</span>
              </div>
            </div>
          </div>
          
          {/* Description */}
          <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-100">
            <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center">
                <span className="w-1 h-8 bg-emerald-500 rounded-full mr-3"></span>
                Sobre este terreno
            </h3>
            <p className="text-slate-600 leading-relaxed mb-6 text-lg">{land.description}</p>
            
            <div className="bg-slate-50 rounded-xl p-5">
                <h4 className="font-bold text-slate-800 mb-3">Principais Características:</h4>
                <div className="flex flex-wrap gap-2">
                    {land.features.map(feature => (
                        <span key={feature} className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-white text-slate-700 border border-slate-200 shadow-sm">
                            <svg className="w-4 h-4 mr-1.5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                            {feature}
                        </span>
                    ))}
                </div>
            </div>
          </div>

          {/* Thumbnails Gallery - New Section below description */}
          {images.length > 1 && (
            <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-100">
                <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center">
                    <span className="w-1 h-8 bg-emerald-500 rounded-full mr-3"></span>
                    Galeria de Fotos
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    {images.map((img, index) => (
                        <button
                            key={index}
                            onClick={() => {
                                setCurrentImageIndex(index);
                                scrollToTop();
                            }}
                            className={`relative rounded-lg overflow-hidden aspect-square border-2 transition-all duration-300 group ${
                                currentImageIndex === index 
                                    ? 'border-emerald-500 ring-2 ring-emerald-200 shadow-md transform scale-[1.02]' 
                                    : 'border-transparent hover:border-emerald-300'
                            }`}
                            aria-label={`Ver imagem ${index + 1} do terreno`}
                        >
                            <img 
                                src={img} 
                                alt={`Miniatura ${index + 1}`} 
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            {currentImageIndex === index && (
                                <div className="absolute inset-0 bg-emerald-500/10 pointer-events-none"></div>
                            )}
                        </button>
                    ))}
                </div>
            </div>
          )}
          
          {/* Map (Iframe) */}
          <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-100">
            <h3 className="text-2xl font-bold text-slate-800 mb-4 border-b pb-2">Localização</h3>
            <div className="relative w-full overflow-hidden rounded-xl border border-slate-300 shadow-inner" style={{ paddingTop: '56.25%' }}> {/* 16:9 Aspect Ratio */}
               <iframe
                title={`Mapa de localização para ${land.title}`}
                src={mapUrl}
                className="absolute top-0 left-0 w-full h-full"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
            <div className="mt-4 flex justify-end">
                <a 
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(land.fullAddress)}`} 
                    target="_blank" 
                    rel="noreferrer"
                    className="text-emerald-600 hover:text-emerald-800 font-semibold text-sm flex items-center"
                >
                    Abrir no Google Maps <span className="ml-1">&rarr;</span>
                </a>
            </div>
          </div>

        </div>
        
        {/* Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          <div className="sticky top-24">
            {/* Price Card */}
            <div className="bg-white p-8 rounded-xl shadow-2xl border-t-8 border-emerald-500">
              <p className="text-sm uppercase tracking-wider text-slate-500 font-bold mb-2">Valor de Investimento</p>
              <div className="text-emerald-600 text-5xl font-extrabold mb-8 tracking-tight">{land.price}</div>
              
              <div className="space-y-4">
                  <WhatsAppButton 
                    text="NEGOCIAR AGORA"
                    href={landWhatsAppLink}
                    className="w-full justify-center text-lg shadow-emerald-200"
                    size="large"
                  />
                  <p className="text-center text-xs text-slate-400">Clique para falar diretamente no WhatsApp</p>
              </div>
            </div>

            {/* Agent Card */}
            <div className="bg-white p-6 rounded-xl shadow-lg text-center mt-6 border border-slate-100">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4 text-emerald-600">
                 <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
              </div>
              <p className="text-slate-500 mb-1 font-medium">Corretor Responsável</p>
              <p className="text-2xl font-bold text-slate-800 mb-4">{WHATSAPP_PHONE_NUMBER}</p>
              <a href={landWhatsAppLink} target="_blank" rel="noopener noreferrer" className="inline-block bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium py-2 px-4 rounded-lg transition-colors text-sm">
                Enviar Mensagem
              </a>
            </div>
          </div>
        </div>

      </div>
    </main>
  );
};

export default LandDetailsPage;
