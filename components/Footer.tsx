
import React from 'react';
import { WHATSAPP_LINK, WHATSAPP_PHONE_NUMBER } from '../constants';

interface FooterProps {
  onAdminClick: () => void;
  navigateTo: (page: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onAdminClick, navigateTo }) => {
  const currentYear = new Date().getFullYear();

  const navigateAndScroll = (sectionId: string) => {
    navigateTo('home');
    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-900">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            
            {/* Column 1: Brand & Desc */}
            <div className="space-y-6">
                <h3 className="text-2xl font-bold text-white">Mota Barbosa Serviços</h3>
                <p className="text-slate-400 leading-relaxed">
                    Referência em qualidade e confiança. Especialistas em limpeza de terreno, poda de árvores e manutenção de imóveis de veraneio. Cuidamos do seu patrimônio como se fosse nosso.
                </p>
                <div className="flex space-x-4">
                    <a href="#" className="w-10 h-10 bg-slate-900 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-pink-600 transition-all border border-slate-800">
                        <i className="fa fa-instagram fa-lg"></i>
                    </a>
                    <a href="#" className="w-10 h-10 bg-slate-900 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-blue-600 transition-all border border-slate-800">
                        <i className="fa fa-facebook fa-lg"></i>
                    </a>
                </div>
            </div>

            {/* Column 2: Navigation */}
            <div>
                <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm border-b border-slate-800 pb-2 inline-block">Navegação Rápida</h4>
                <ul className="space-y-3">
                    <li><a onClick={() => navigateAndScroll('services')} className="hover:text-emerald-400 transition-colors cursor-pointer flex items-center group"><span className="w-1.5 h-1.5 bg-slate-600 group-hover:bg-emerald-500 rounded-full mr-3 transition-colors"></span> Serviços</a></li>
                    <li><a onClick={() => navigateAndScroll('about')} className="hover:text-emerald-400 transition-colors cursor-pointer flex items-center group"><span className="w-1.5 h-1.5 bg-slate-600 group-hover:bg-emerald-500 rounded-full mr-3 transition-colors"></span> Sobre Nós</a></li>
                    <li><a onClick={() => navigateAndScroll('land-sales')} className="hover:text-emerald-400 transition-colors cursor-pointer flex items-center group"><span className="w-1.5 h-1.5 bg-slate-600 group-hover:bg-emerald-500 rounded-full mr-3 transition-colors"></span> Venda de Terrenos</a></li>
                    <li><a onClick={() => navigateAndScroll('gallery')} className="hover:text-emerald-400 transition-colors cursor-pointer flex items-center group"><span className="w-1.5 h-1.5 bg-slate-600 group-hover:bg-emerald-500 rounded-full mr-3 transition-colors"></span> Galeria</a></li>
                </ul>
            </div>

            {/* Column 3: Contact Info */}
            <div>
                <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm border-b border-slate-800 pb-2 inline-block">Fale Conosco</h4>
                <div className="space-y-4">
                    <p className="text-sm text-slate-500 mb-2">Estamos prontos para atender você via WhatsApp ou telefone.</p>
                    <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="flex items-center text-slate-300 hover:text-emerald-400 transition-colors group bg-slate-900 p-4 rounded-xl border border-slate-800 hover:border-emerald-500/30">
                        <div className="w-10 h-10 bg-emerald-500/10 rounded-full flex items-center justify-center mr-4 group-hover:bg-emerald-500 text-emerald-500 group-hover:text-white transition-all">
                            <i className="fa fa-whatsapp fa-lg"></i>
                        </div>
                        <div>
                            <span className="block text-xs text-slate-500 font-bold uppercase">WhatsApp / Telefone</span>
                            <span className="font-bold text-lg">{WHATSAPP_PHONE_NUMBER}</span>
                        </div>
                    </a>
                </div>
            </div>

        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-900 bg-slate-950">
        <div className="container mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-slate-600">
            <p className="mb-2 md:mb-0 text-center md:text-left">
              &copy; {currentYear} Mota Barbosa Serviços. Todos os direitos reservados. Feito por <a href="https://www.linkedin.com/in/eusoumanoelnetto" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-500 transition-colors font-medium">Manoel Coelho</a>
            </p>
            <div className="flex items-center space-x-4">
                 <button onClick={onAdminClick} className="hover:text-emerald-400 transition-colors">
                  Área Administrativa
                </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
