
import React, { useState, useEffect } from 'react';
import { WhatsAppButton } from './WhatsAppButton';
import { WHATSAPP_LINK } from '../constants';

const Hero: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    setIsLoaded(true);

    const handleScroll = () => {
      setOffsetY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section 
      className="relative py-28 md:py-48 text-white overflow-hidden"
    >
      {/* Background Image com Parallax */}
      <div 
        className="absolute inset-0 w-full h-[120%] bg-cover bg-center pointer-events-none"
        style={{ 
            backgroundImage: "url('https://www.eparaguacu.sp.gov.br/admin/globalarq/noticia/noticia/651_366/ab8fd0abd3eca4c28f3a7b8bd7be2e6f.jpeg')",
            transform: `translateY(${offsetY * 0.5}px)`, // A imagem se move na metade da velocidade do scroll
            top: 0
        }}
      />

      {/* Overlay Escuro */}
      <div className="absolute inset-0 bg-black/60 z-0"></div>

      {/* Conteúdo */}
      <div className="container mx-auto px-6 text-center relative z-10">
        <h2 
          className={`text-4xl md:text-6xl font-extrabold leading-tight mb-4 tracking-tight transition-all duration-700 ease-out ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-5'}`} 
          style={{textShadow: '0 2px 6px rgba(0,0,0,0.7)'}}
        >
          Valorize seu Patrimônio.<br /> Especialistas em Pintura, Limpeza de Terreno e Poda.
        </h2>
        <p 
          className={`text-lg md:text-xl max-w-3xl mx-auto mb-8 text-slate-100 transition-all duration-700 ease-out delay-200 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-5'}`}
        >
          Seja para a pintura da sua casa, manutenção de pousada ou a completa limpeza de terreno, nossa equipe garante um serviço impecável, deixando seu espaço bonito e seguro.
        </p>
        <div className={`transition-all duration-700 ease-out delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
          <WhatsAppButton text="Solicitar Orçamento Gratuito" href={WHATSAPP_LINK} size="large" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
