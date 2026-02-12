
import React, { useState } from 'react';
import { WHATSAPP_PHONE_NUMBER } from '../constants';

const Contact: React.FC = () => {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    // Simulação de envio de formulário
    setTimeout(() => {
        setFormStatus('success');
        // Reset opcional após 5 segundos
        setTimeout(() => setFormStatus('idle'), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="relative py-20 bg-slate-950 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
          <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-[-10%] left-[-5%] w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto bg-slate-900 rounded-3xl shadow-2xl overflow-hidden flex flex-col lg:flex-row border border-slate-800">
            
            {/* Left Column - Info */}
            <div className="lg:w-2/5 bg-gradient-to-br from-emerald-600 to-emerald-900 p-10 text-white flex flex-col justify-between relative overflow-hidden">
                <div className="relative z-10">
                    <h2 className="text-3xl font-bold mb-6">Vamos Conversar?</h2>
                    <p className="text-emerald-100 mb-8 leading-relaxed">
                        Preencha o formulário e entraremos em contato em breve para um orçamento personalizado. Se preferir agilidade, chame no WhatsApp!
                    </p>
                    
                    <div className="space-y-6">
                        <div className="flex items-center group">
                            <div className="w-10 h-10 bg-emerald-500/20 rounded-full flex items-center justify-center mr-4 backdrop-blur-sm group-hover:bg-emerald-500/30 transition-colors">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                            </div>
                            <span className="font-medium tracking-wide">{WHATSAPP_PHONE_NUMBER}</span>
                        </div>
                        <div className="flex items-center group">
                            <div className="w-10 h-10 bg-emerald-500/20 rounded-full flex items-center justify-center mr-4 backdrop-blur-sm group-hover:bg-emerald-500/30 transition-colors">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                            </div>
                            <span className="font-medium tracking-wide">contato@motabarbosa.com.br</span>
                        </div>
                    </div>
                </div>
                
                {/* Decorative elements */}
                <div className="absolute bottom-[-20%] right-[-20%] w-64 h-64 bg-white/10 rounded-full blur-2xl"></div>
                <div className="absolute top-10 right-10 opacity-20">
                     <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 24 24"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/></svg>
                </div>
            </div>

            {/* Right Column - Form */}
            <div className="lg:w-3/5 p-8 lg:p-12 bg-slate-900/50 backdrop-blur-sm">
                {formStatus === 'success' ? (
                     <div className="h-full flex flex-col items-center justify-center text-center animate-fadeIn min-h-[400px]">
                        <div className="w-24 h-24 bg-emerald-500/10 rounded-full flex items-center justify-center mb-6 text-emerald-500 border border-emerald-500/20 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
                             <svg className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                        </div>
                        <h3 className="text-3xl font-bold text-white mb-2">Mensagem Enviada!</h3>
                        <p className="text-slate-400 mb-8 text-lg">Agradecemos o contato. Nossa equipe retornará o mais breve possível.</p>
                        <button 
                            onClick={() => setFormStatus('idle')} 
                            className="text-emerald-500 hover:text-emerald-400 font-semibold border-b border-transparent hover:border-emerald-500 transition-all pb-0.5"
                        >
                            Enviar nova mensagem
                        </button>
                     </div>
                ) : (
                    <form onSubmit={handleSubmit}>
                        <h3 className="text-2xl font-bold text-white mb-8 hidden lg:block">Envie uma mensagem</h3>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Nome */}
                            <div className="relative group">
                                <div className={`absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none transition-colors duration-300 ${focusedField === 'name' ? 'text-emerald-500' : 'text-slate-500'}`}>
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                                </div>
                                <input 
                                    type="text" 
                                    id="name" 
                                    required
                                    className="w-full pl-10 pr-4 py-3.5 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-transparent focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all peer shadow-inner"
                                    placeholder="Nome"
                                    onFocus={() => setFocusedField('name')}
                                    onBlur={() => setFocusedField(null)}
                                />
                                <label htmlFor="name" className="absolute left-10 -top-2.5 bg-slate-900 px-1 text-sm text-slate-400 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-slate-500 peer-placeholder-shown:top-3.5 peer-focus:-top-2.5 peer-focus:text-emerald-500 peer-focus:text-sm cursor-text rounded">
                                    Nome Completo
                                </label>
                            </div>

                            {/* Telefone */}
                            <div className="relative group">
                                <div className={`absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none transition-colors duration-300 ${focusedField === 'phone' ? 'text-emerald-500' : 'text-slate-500'}`}>
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                                </div>
                                <input 
                                    type="tel" 
                                    id="phone" 
                                    required
                                    className="w-full pl-10 pr-4 py-3.5 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-transparent focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all peer shadow-inner"
                                    placeholder="Telefone"
                                    onFocus={() => setFocusedField('phone')}
                                    onBlur={() => setFocusedField(null)}
                                />
                                <label htmlFor="phone" className="absolute left-10 -top-2.5 bg-slate-900 px-1 text-sm text-slate-400 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-slate-500 peer-placeholder-shown:top-3.5 peer-focus:-top-2.5 peer-focus:text-emerald-500 peer-focus:text-sm cursor-text rounded">
                                    Telefone
                                </label>
                            </div>
                        </div>

                        {/* Email */}
                        <div className="relative group mt-6">
                            <div className={`absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none transition-colors duration-300 ${focusedField === 'email' ? 'text-emerald-500' : 'text-slate-500'}`}>
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                            </div>
                            <input 
                                type="email" 
                                id="email" 
                                required
                                className="w-full pl-10 pr-4 py-3.5 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-transparent focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all peer shadow-inner"
                                placeholder="Email"
                                onFocus={() => setFocusedField('email')}
                                onBlur={() => setFocusedField(null)}
                            />
                            <label htmlFor="email" className="absolute left-10 -top-2.5 bg-slate-900 px-1 text-sm text-slate-400 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-slate-500 peer-placeholder-shown:top-3.5 peer-focus:-top-2.5 peer-focus:text-emerald-500 peer-focus:text-sm cursor-text rounded">
                                Email
                            </label>
                        </div>

                        {/* Message */}
                        <div className="relative group mt-6">
                             <div className={`absolute top-3.5 left-3 pointer-events-none transition-colors duration-300 ${focusedField === 'message' ? 'text-emerald-500' : 'text-slate-500'}`}>
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>
                            </div>
                            <textarea 
                                id="message" 
                                required
                                rows={4}
                                className="w-full pl-10 pr-4 py-3.5 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-transparent focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all peer resize-none shadow-inner"
                                placeholder="Mensagem"
                                onFocus={() => setFocusedField('message')}
                                onBlur={() => setFocusedField(null)}
                            ></textarea>
                            <label htmlFor="message" className="absolute left-10 -top-2.5 bg-slate-900 px-1 text-sm text-slate-400 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-slate-500 peer-placeholder-shown:top-3.5 peer-focus:-top-2.5 peer-focus:text-emerald-500 peer-focus:text-sm cursor-text rounded">
                                Como podemos ajudar?
                            </label>
                        </div>

                        <button 
                            type="submit" 
                            disabled={formStatus === 'submitting'}
                            className="mt-8 w-full bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-emerald-500/20 transition-all transform hover:-translate-y-1 active:scale-[0.98] disabled:opacity-70 disabled:cursor-wait flex items-center justify-center group"
                        >
                             {formStatus === 'submitting' ? (
                                <span className="flex items-center">
                                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Enviando...
                                </span>
                            ) : (
                                <>
                                    <span>Enviar Mensagem</span>
                                    <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                                </>
                            )}
                        </button>
                    </form>
                )}
            </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
