
import React, { useState, useMemo } from 'react';
import { LandCard } from '../components/LandCard';
import { LandListing } from '../types';

const AllLandsPage: React.FC<{ landListings: LandListing[], navigateTo: (page: string, landId?: number) => void }> = ({ landListings, navigateTo }) => {
  // Estados para filtros e ordenação
  const [filterType, setFilterType] = useState<string>('');
  const [minPrice, setMinPrice] = useState<string>('');
  const [maxPrice, setMaxPrice] = useState<string>('');
  const [sortOrder, setSortOrder] = useState<string>('newest');

  // Extrair tipos de propriedade únicos para o dropdown
  const propertyTypes = useMemo(() => {
    const types = new Set(landListings.map(l => l.propertyType));
    return Array.from(types).sort();
  }, [landListings]);

  // Função para limpar preço: "R$ 150.000" -> 150000
  const parsePrice = (priceStr: string) => {
    return parseFloat(priceStr.replace(/[^0-9,]/g, '').replace(',', '.')) || 0;
  };

  // Lógica de filtragem e ordenação
  const filteredAndSortedListings = useMemo(() => {
    let result = [...landListings];

    // 1. Filtro por Tipo
    if (filterType) {
      result = result.filter(land => land.propertyType === filterType);
    }

    // 2. Filtro por Preço Mínimo
    if (minPrice) {
      const min = parseFloat(minPrice);
      if (!isNaN(min)) {
        result = result.filter(land => parsePrice(land.price) >= min);
      }
    }

    // 3. Filtro por Preço Máximo
    if (maxPrice) {
      const max = parseFloat(maxPrice);
      if (!isNaN(max)) {
        result = result.filter(land => parsePrice(land.price) <= max);
      }
    }

    // 4. Ordenação
    result.sort((a, b) => {
      switch (sortOrder) {
        case 'price_asc':
          return parsePrice(a.price) - parsePrice(b.price);
        case 'price_desc':
          return parsePrice(b.price) - parsePrice(a.price);
        case 'oldest':
          return a.id - b.id; // Assume ID incremental cronológico
        case 'newest':
        default:
          return b.id - a.id;
      }
    });

    return result;
  }, [landListings, filterType, minPrice, maxPrice, sortOrder]);

  const clearFilters = () => {
    setFilterType('');
    setMinPrice('');
    setMaxPrice('');
    setSortOrder('newest');
  };

  return (
    <main>
       <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out forwards;
        }
      `}</style>
      <section id="all-lands" className="py-20 bg-slate-50 min-h-screen">
        <div className="container mx-auto px-6">
          
          <div className="text-center mb-12 animate-fadeIn">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900">Nossos Terrenos Disponíveis</h1>
            <p className="text-lg text-slate-600 mt-4 max-w-3xl mx-auto">
              Explore todas as nossas oportunidades. Encontre o lugar perfeito para seu próximo projeto, seja para construir, investir ou lazer.
            </p>
            <button 
              onClick={() => navigateTo('home')} 
              className="mt-6 text-emerald-600 font-semibold hover:text-emerald-800 transition-colors inline-flex items-center px-4 py-2 rounded-lg hover:bg-emerald-50"
            >
              <span className="mr-2">&larr;</span> Voltar para a página inicial
            </button>
          </div>

          {/* Área de Filtros */}
          <div className="bg-white p-6 rounded-xl shadow-lg mb-10 border border-slate-200 animate-fadeIn" style={{ animationDelay: '100ms' }}>
            <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                <h2 className="text-lg font-bold text-slate-800 flex items-center">
                    <svg className="w-5 h-5 mr-2 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"></path></svg>
                    Filtrar Imóveis
                </h2>
                <div className="text-sm text-slate-500">
                   Mostrando <span className="font-bold text-emerald-600">{filteredAndSortedListings.length}</span> resultados
                </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Filtro por Tipo */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 ml-1">Tipo de Imóvel</label>
                <select 
                  value={filterType} 
                  onChange={(e) => setFilterType(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-emerald-500 focus:border-emerald-500 block p-2.5 transition-colors"
                >
                  <option value="">Todos os Tipos</option>
                  {propertyTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              {/* Filtro por Preço */}
              <div className="flex space-x-2">
                 <div className="w-1/2">
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 ml-1">Preço Mín (R$)</label>
                    <input 
                      type="number" 
                      placeholder="0" 
                      value={minPrice}
                      onChange={(e) => setMinPrice(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-emerald-500 focus:border-emerald-500 block p-2.5 transition-colors"
                    />
                 </div>
                 <div className="w-1/2">
                    <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 ml-1">Preço Máx (R$)</label>
                    <input 
                      type="number" 
                      placeholder="Ilimitado" 
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-emerald-500 focus:border-emerald-500 block p-2.5 transition-colors"
                    />
                 </div>
              </div>

              {/* Ordenação */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5 ml-1">Ordenar Por</label>
                <select 
                  value={sortOrder} 
                  onChange={(e) => setSortOrder(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-emerald-500 focus:border-emerald-500 block p-2.5 transition-colors"
                >
                  <option value="newest">Mais Recentes</option>
                  <option value="oldest">Mais Antigos</option>
                  <option value="price_asc">Menor Preço</option>
                  <option value="price_desc">Maior Preço</option>
                </select>
              </div>

              {/* Botão Limpar */}
              <div className="flex items-end">
                <button 
                  onClick={clearFilters}
                  className="w-full text-slate-600 bg-white border border-slate-300 hover:bg-slate-50 hover:text-slate-800 focus:ring-4 focus:outline-none focus:ring-slate-100 font-bold rounded-lg text-sm px-5 py-2.5 text-center transition-all flex justify-center items-center"
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                  Limpar Filtros
                </button>
              </div>
            </div>
          </div>

          {/* Grid de Resultados */}
          {filteredAndSortedListings.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredAndSortedListings.map((listing, index) => (
                <div 
                  key={listing.id}
                  className="animate-fadeIn"
                  style={{ animationDelay: `${index * 50}ms`, opacity: 0}}
                >
                  <LandCard listing={listing} navigateTo={navigateTo} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white rounded-xl shadow-sm border border-slate-200 animate-fadeIn">
                <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
                    <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Nenhum terreno encontrado</h3>
                <p className="text-slate-500 mb-6 max-w-md mx-auto">Não encontramos imóveis que correspondam aos seus filtros atuais. Tente ajustar os valores ou limpar a busca.</p>
                <button 
                  onClick={clearFilters}
                  className="px-6 py-2.5 bg-emerald-600 text-white font-bold rounded-lg hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-500/30"
                >
                  Limpar Filtros e Ver Tudo
                </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
};

export default AllLandsPage;
