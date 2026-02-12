
import React from 'react';
import { LandListing } from '../types';

interface AdminPageProps {
  landListings: LandListing[];
  onAdd: () => void;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
  navigateTo: (page: string) => void;
}

const AdminPage: React.FC<AdminPageProps> = ({ landListings, onAdd, onEdit, onDelete, navigateTo }) => {
  
  return (
    <main className="bg-white py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 border-b pb-4 gap-4">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900">Painel de Administração</h1>
          <div className="flex flex-wrap gap-2 justify-center md:justify-end">
            <button
                onClick={() => navigateTo('home')}
                className="px-4 py-2 text-slate-600 font-semibold hover:text-slate-800 transition-colors bg-slate-100 rounded-lg"
            >
                &larr; Voltar ao Site
            </button>
            <button 
              onClick={onAdd}
              className="px-4 py-2 bg-emerald-500 text-white font-bold rounded-lg hover:bg-emerald-600 transition-colors shadow flex items-center"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
              Novo Terreno
            </button>
          </div>
        </div>

        <div className="bg-slate-50 p-6 rounded-xl shadow-inner border border-slate-200">
          {landListings.length === 0 ? (
            <div className="text-center py-12">
                <p className="text-slate-500 text-lg">Nenhum terreno cadastrado.</p>
                <button onClick={onAdd} className="mt-4 text-emerald-600 font-semibold hover:underline">Cadastre o primeiro</button>
            </div>
          ) : (
            <ul className="space-y-4">
              {landListings.map(land => (
                <li key={land.id} className="bg-white p-4 rounded-lg shadow-sm border border-slate-100 flex flex-col sm:flex-row justify-between items-center hover:shadow-md transition-shadow">
                  <div className="flex items-center space-x-4 mb-4 sm:mb-0 w-full sm:w-auto">
                    <div className="w-16 h-16 rounded-md overflow-hidden bg-slate-200 flex-shrink-0">
                         {land.images && land.images[0] ? (
                             <img src={land.images[0]} alt="" className="w-full h-full object-cover" />
                         ) : (
                             <div className="w-full h-full flex items-center justify-center text-slate-400 text-xs">Sem foto</div>
                         )}
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-slate-800">{land.title}</h3>
                        <div className="flex space-x-3 text-sm text-slate-500">
                             <span>Cod: <span className="font-mono bg-slate-100 px-1 rounded text-slate-700 font-bold">{land.code}</span></span>
                             <span>{land.price}</span>
                        </div>
                    </div>
                  </div>
                  <div className="flex space-x-3 w-full sm:w-auto justify-end border-t sm:border-t-0 pt-4 sm:pt-0 border-slate-100">
                    <button 
                      onClick={() => onEdit(land.id)}
                      className="text-slate-600 hover:text-emerald-600 font-semibold px-3 py-1 rounded hover:bg-emerald-50 transition-colors"
                    >
                      Editar
                    </button>
                    <button 
                      onClick={() => onDelete(land.id)}
                      className="text-red-500 hover:text-red-700 font-semibold px-3 py-1 rounded hover:bg-red-50 transition-colors"
                    >
                      Excluir
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </main>
  );
};

export default AdminPage;
