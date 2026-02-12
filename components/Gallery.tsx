
import React, { useState, useEffect, useRef, useCallback } from 'react';

// --- Dados & Ícones Específicos ---

const galleryImages = [
  { 
    id: 1, 
    src: 'https://sema.portovelho.ro.gov.br/uploads/editor/images/MUTIRA%CC%83O_%20SKATE%20PARK%20-%20Leandro%20Morais%20-2%20(1).jpg', 
    alt: 'Equipe realizando poda técnica e segura, garantindo a saúde das árvores e segurança do local.', 
    category: 'Poda de Árvores',
    tag: 'Jardinagem',
    icon: (className: string) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>
  },
  { 
    id: 2, 
    src: 'https://yata-apix-00b507b4-7088-402f-b496-0f0ebc003f4f.s3-object.locaweb.com.br/a97fd17eeb3b4a49b5f422d54316f66d.jpg', 
    alt: 'Acabamento impecável em gramados residenciais e comerciais, valorizando a estética do imóvel.', 
    category: 'Corte de Grama',
    tag: 'Manutenção',
    icon: (className: string) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 5.758a3 3 0 10-4.243 4.243 3 3 0 004.243-4.243zm0-5.758a3 3 0 10-4.243-4.243 3 3 0 004.243 4.243z" /></svg>
  },
  { 
    id: 3, 
    src: 'https://i.ytimg.com/vi/3SRtWDs3GQI/hq720.jpg', 
    alt: 'Limpeza pesada e remoção de entulho para deixar seu terreno pronto para uso ou venda.', 
    category: 'Limpeza de Terreno',
    tag: 'Limpeza Pesada',
    icon: (className: string) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
  },
  { 
    id: 4, 
    src: 'https://img.olx.com.br/images/86/861621490199910.jpg', 
    alt: 'Terrenos preparados e documentados disponíveis para venda imediata em excelentes localizações.', 
    category: 'Venda de Terrenos',
    tag: 'Imobiliário',
    icon: (className: string) => <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
  }
];

// --- Ícones de UI ---
const ChevronLeftIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
  </svg>
);

const ChevronRightIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
  </svg>
);

const XMarkIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const Gallery: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);
  
  // Estados para controle de animação
  const [isAnimating, setIsAnimating] = useState(false);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  
  const sectionRef = useRef<HTMLElement>(null);

  // Intersection Observer para animação de entrada da seção
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(sectionRef.current!);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  // Bloquear scroll do body quando modal aberto
  useEffect(() => {
    if (selectedImageIndex !== null) {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }
    return () => {
      document.body.classList.remove('overflow-hidden');
    };
  }, [selectedImageIndex]);

  // Função centralizada para trocar imagem com animação
  const changeImage = useCallback((newIndex: number, newDirection: 'next' | 'prev') => {
    if (isAnimating) return; // Previne duplo clique

    setDirection(newDirection);
    setIsAnimating(true); // Inicia animação de saída

    // Tempo deve coincidir com a duração do CSS (500ms)
    setTimeout(() => {
        setSelectedImageIndex(newIndex);
        setIsAnimating(false); // Inicia animação de entrada (pois o CSS reage à mudança de estado)
    }, 400); 
  }, [isAnimating]);

  const handlePrev = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (selectedImageIndex === null) return;
    const newIndex = selectedImageIndex === 0 ? galleryImages.length - 1 : selectedImageIndex - 1;
    changeImage(newIndex, 'prev');
  }, [selectedImageIndex, changeImage]);

  const handleNext = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (selectedImageIndex === null) return;
    const newIndex = selectedImageIndex === galleryImages.length - 1 ? 0 : selectedImageIndex + 1;
    changeImage(newIndex, 'next');
  }, [selectedImageIndex, changeImage]);

  const handleClose = useCallback(() => {
    setSelectedImageIndex(null);
  }, []);

  // Teclado
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedImageIndex === null) return;
      
      switch (e.key) {
        case 'ArrowLeft':
          handlePrev();
          break;
        case 'ArrowRight':
          handleNext();
          break;
        case 'Escape':
          handleClose();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImageIndex, handlePrev, handleNext, handleClose]);

  // Classes dinâmicas para a transição
  const getTransitionClass = () => {
    const baseClass = "transition-all duration-500 ease-out transform";
    
    if (!isAnimating) {
        // Estado Ativo (Visível)
        return `${baseClass} opacity-100 scale-100 blur-0 translate-x-0`;
    }

    // Estado de Saída (Animando)
    if (direction === 'next') {
        // Saindo para a esquerda
        return `${baseClass} opacity-0 scale-95 blur-sm -translate-x-20`;
    } else {
        // Saindo para a direita
        return `${baseClass} opacity-0 scale-95 blur-sm translate-x-20`;
    }
  };

  return (
    <section 
      id="gallery" 
      ref={sectionRef} 
      className={`py-12 md:py-24 bg-gradient-to-b from-white to-slate-50 transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
    >
      {/* Container Padronizado */}
      <div className="container mx-auto px-6 max-w-7xl">
        
        <div className="text-center mb-10 md:mb-16">
          <div className="inline-flex items-center justify-center p-1.5 bg-emerald-100 rounded-full mb-4">
             <span className="bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest shadow-sm">Excelência</span>
             <span className="px-3 text-emerald-800 text-xs font-bold uppercase tracking-widest">Em Cada Detalhe</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4 md:mb-6 tracking-tight">Portfólio de Serviços</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Veja como transformamos espaços. Do cuidado com jardins à limpeza pesada de terrenos, nossa qualidade fala por si.
          </p>
        </div>
        
        {/* Grid Cinematic */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {galleryImages.map((image, index) => (
            <div 
              key={image.id} 
              className={`group relative h-64 md:h-96 rounded-2xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl hover:shadow-emerald-500/20 transition-all duration-500 bg-slate-900 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
              style={{ transitionDelay: `${index * 150}ms`}}
              onClick={() => setSelectedImageIndex(index)}
            >
              {/* Image */}
              <img 
                src={image.src} 
                alt={image.category} 
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105" 
                loading="lazy"
              />
              
              {/* Dynamic Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
              
              {/* Green Tint on Hover */}
              <div className="absolute inset-0 bg-emerald-600/0 group-hover:bg-emerald-600/10 transition-colors duration-300 mix-blend-overlay" />

              {/* Tag (Top Right) */}
              <div className="absolute top-6 right-6 z-20">
                 <span className="bg-black/40 backdrop-blur-md text-white border border-white/20 text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider shadow-sm group-hover:bg-emerald-500 group-hover:border-emerald-400 transition-colors duration-300">
                    {image.tag}
                 </span>
              </div>

              {/* Icon Badge (Top Left) */}
              <div className="absolute top-6 left-6 z-20 opacity-100 transform translate-y-0 transition-all duration-300">
                 <div className="bg-white/90 backdrop-blur-md text-emerald-600 p-3 rounded-2xl shadow-lg group-hover:scale-110 transition-transform">
                    {image.icon("w-6 h-6")}
                 </div>
              </div>

              {/* "View" Action Button */}
              <div className="absolute inset-0 flex items-center justify-center z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-white/20 backdrop-blur-md border border-white/30 text-white rounded-full p-5 transform scale-50 group-hover:scale-100 transition-transform duration-300 delay-75 shadow-2xl">
                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                  </div>
              </div>

              {/* Content (Bottom Left) */}
              <div className="absolute bottom-0 left-0 w-full p-8 z-20">
                  <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-white font-bold text-2xl md:text-3xl mb-2 leading-tight group-hover:text-emerald-100 transition-colors drop-shadow-md">
                        {image.category}
                    </h3>
                    <div className="h-0 group-hover:h-auto overflow-hidden transition-all duration-300">
                         <p className="text-slate-200 text-sm md:text-base font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100 line-clamp-2 max-w-md">
                            {image.alt}
                        </p>
                    </div>
                  </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Immersive Lightbox Modal */}
      {selectedImageIndex !== null && (
        <div 
          className="fixed inset-0 z-[100] bg-slate-950/95 backdrop-blur-xl flex items-center justify-center transition-opacity duration-300 animate-fadeIn"
          onClick={handleClose}
        >
          {/* Top Bar Controls */}
          <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-center z-[110]" onClick={e => e.stopPropagation()}>
             <div className="bg-white/10 backdrop-blur-md border border-white/10 px-4 py-1.5 rounded-full text-white/80 text-sm font-mono tracking-widest shadow-lg">
                {String(selectedImageIndex + 1).padStart(2, '0')} / {String(galleryImages.length).padStart(2, '0')}
             </div>
             <button 
                onClick={handleClose}
                className="group flex items-center justify-center w-12 h-12 rounded-full bg-white/5 hover:bg-white/20 transition-all text-white/70 hover:text-white border border-white/10 hover:rotate-90 duration-300"
                title="Fechar (Esc)"
              >
                <XMarkIcon className="w-8 h-8" />
             </button>
          </div>

          {/* Navigation Buttons (Desktop) */}
          <button 
            className="hidden md:flex absolute left-8 z-[110] items-center justify-center w-16 h-16 rounded-full bg-white/5 hover:bg-emerald-500/80 hover:scale-110 border border-white/10 text-white transition-all duration-300 backdrop-blur-sm shadow-2xl group"
            onClick={handlePrev}
            disabled={isAnimating}
          >
            <ChevronLeftIcon className={`w-8 h-8 transition-transform ${isAnimating ? 'opacity-50' : 'group-hover:-translate-x-1'}`} />
          </button>

          <button 
            className="hidden md:flex absolute right-8 z-[110] items-center justify-center w-16 h-16 rounded-full bg-white/5 hover:bg-emerald-500/80 hover:scale-110 border border-white/10 text-white transition-all duration-300 backdrop-blur-sm shadow-2xl group"
            onClick={handleNext}
            disabled={isAnimating}
          >
            <ChevronRightIcon className={`w-8 h-8 transition-transform ${isAnimating ? 'opacity-50' : 'group-hover:translate-x-1'}`} />
          </button>

          {/* Main Content Area */}
          <div 
            className="w-full h-full flex flex-col items-center justify-center p-4 md:p-12 relative pointer-events-none" 
          >
             {/* Image Wrapper com Animação */}
            <div 
                className={`
                    relative max-h-[55vh] md:max-h-[75vh] max-w-6xl w-auto pointer-events-auto 
                    ${getTransitionClass()}
                `}
                onClick={(e) => e.stopPropagation()} 
            >
                {/* Photo Frame Effect */}
                <div className="bg-white p-1 md:p-2 rounded-lg shadow-2xl overflow-hidden">
                    <img 
                        src={galleryImages[selectedImageIndex].src} 
                        alt={galleryImages[selectedImageIndex].alt} 
                        className="max-h-[54vh] md:max-h-[70vh] w-auto object-contain rounded bg-slate-100 select-none" 
                        draggable={false}
                    />
                </div>
            </div>
            
            {/* Glassmorphism Caption Panel com Animação */}
            <div 
                className={`
                    mt-4 md:mt-8 w-full max-w-2xl text-center pointer-events-auto 
                    bg-slate-900/60 backdrop-blur-md border border-white/10 p-5 md:p-8 rounded-2xl shadow-2xl
                    ${isAnimating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}
                    transition-all duration-500 delay-75 ease-out
                `}
                onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-col items-center">
                  <div className="flex items-center space-x-2 mb-3">
                      {galleryImages[selectedImageIndex].icon("w-5 h-5 text-emerald-400")}
                      <span className="text-emerald-400 text-xs font-bold uppercase tracking-widest">{galleryImages[selectedImageIndex].tag}</span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 tracking-tight">
                    {galleryImages[selectedImageIndex].category}
                  </h3>
                  <p className="text-slate-300 text-sm md:text-base leading-relaxed max-w-lg mx-auto">
                    {galleryImages[selectedImageIndex].alt}
                  </p>
              </div>

              {/* Mobile Navigation Controls */}
              <div className="flex md:hidden justify-center items-center space-x-12 mt-6 pt-6 border-t border-white/10">
                   <button 
                    onClick={handlePrev}
                    disabled={isAnimating}
                    className="p-4 text-white hover:text-emerald-400 active:scale-95 transition-all disabled:opacity-30"
                  >
                    <ChevronLeftIcon className="w-8 h-8" />
                  </button>
                  <button 
                    onClick={handleNext}
                    disabled={isAnimating}
                    className="p-4 text-white hover:text-emerald-400 active:scale-95 transition-all disabled:opacity-30"
                  >
                    <ChevronRightIcon className="w-8 h-8" />
                  </button>
              </div>
            </div>
          </div>

        </div>
      )}
    </section>
  );
};

export default Gallery;
