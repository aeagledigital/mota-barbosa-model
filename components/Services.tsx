
import React, { useState, useEffect, useRef } from 'react';

const TreeIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} width="24" height="24" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
        <path d="M12 13l-2 -2"></path>
        <path d="M12 12l2 -2"></path>
        <path d="M12 21v-13"></path>
        <path d="M9.824 15.995a3 3 0 0 1 -2.743 -3.69a3 3 0 0 1 .304 -4.833a3 3 0 0 1 4.615 -3.472a3 3 0 0 1 4.614 3.472a3 3 0 0 1 .305 4.833a3 3 0 0 1 -2.744 3.69h-4z"></path>
    </svg>
);

const SparklesIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
);

const TagIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6z" />
    </svg>
);

const CalendarIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
);

const PaintBrushIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
    </svg>
);


const ServiceCard: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode }> = ({ icon, title, children }) => {
    return (
        <div className="bg-slate-50/50 p-6 md:p-8 rounded-xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 flex flex-col border border-slate-200">
            <div className="flex-shrink-0 flex items-center justify-center h-14 w-14 md:h-16 md:w-16 bg-emerald-100 text-emerald-600 rounded-full mb-4 md:mb-6">
                {icon}
            </div>
            <div className="flex-grow">
              <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-3 md:mb-4">{title}</h3>
              <p className="text-slate-600 leading-relaxed text-sm md:text-base">{children}</p>
            </div>
        </div>
    );
}

const Services: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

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

  return (
    <section 
      id="services" 
      ref={sectionRef} 
      className={`py-10 md:py-20 bg-white transition-all duration-700 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
    >
      <div className="container mx-auto px-6">
        <div className="text-center mb-8 md:mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Nossos Serviços</h2>
          <p className="text-lg text-slate-600 mt-4 max-w-3xl mx-auto">
            Oferecemos soluções completas para sua residência ou terreno. Desde a pintura profissional, poda de árvores até a limpeza de terreno para venda.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 md:gap-8 justify-center">
             <ServiceCard title="Serviços de Pintura" icon={<PaintBrushIcon className="w-7 h-7 md:w-8 md:h-8" />}>
                Renove seu imóvel com nossos serviços de pintura residencial e comercial. Utilizamos materiais de qualidade para um acabamento perfeito.
            </ServiceCard>
            <ServiceCard title="Poda de Árvores" icon={<TreeIcon className="w-7 h-7 md:w-8 md:h-8" />}>
                Realizamos a poda de árvores profissional para garantir a segurança e estética. Essencial para manutenção de pousada ou casa de praia.
            </ServiceCard>
            <ServiceCard title="Corte de Grama" icon={<SparklesIcon className="w-7 h-7 md:w-8 md:h-8" />}>
                Nosso serviço de corte de grama deixa sua propriedade com visual limpo e bem cuidado. Ideal para valorizar seu imóvel.
            </ServiceCard>
             <ServiceCard title="Manutenção Mensal" icon={<CalendarIcon className="w-7 h-7 md:w-8 md:h-8" />}>
                Planos contínuos de manutenção de pousada e casa de praia. Seu patrimônio impecável o ano todo. Foco na sua tranquilidade.
            </ServiceCard>
            <ServiceCard title="Venda Conosco" icon={<TagIcon className="w-7 h-7 md:w-8 md:h-8" />}>
                Quer vender mais rápido? Uma limpeza de terreno profissional impressiona compradores. Cuidamos de tudo para acelerar seu negócio.
            </ServiceCard>
        </div>
      </div>
    </section>
  );
};

export default Services;
