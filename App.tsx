
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Gallery from './components/Gallery';
import LandSales from './components/LandSales';
import CTA from './components/CTA';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AllLandsPage from './pages/AllLands';
import LandDetailsPage from './pages/LandDetails';
import AdminPage from './pages/AdminPage';
import LandForm from './pages/LandForm';
import { PasswordModal } from './components/PasswordModal';
import { initialLandListings } from './data/initialLands';
import { LandListing } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedLandId, setSelectedLandId] = useState<number | null>(null);
  const [editingLand, setEditingLand] = useState<LandListing | null>(null);
  const [landListings, setLandListings] = useState<LandListing[]>([]);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);

  // Carregar dados do localStorage e verificar link de compartilhamento
  useEffect(() => {
    let loadedLands = initialLandListings;
    try {
      // Atualizado para v3 para aplicar as novas imagens "Em Breve"
      const storedLands = localStorage.getItem('landListings_v3'); 
      if (storedLands) {
        loadedLands = JSON.parse(storedLands);
      } else {
        localStorage.setItem('landListings_v3', JSON.stringify(initialLandListings));
      }
    } catch (error) {
      console.error("Failed to load lands from localStorage", error);
    }
    setLandListings(loadedLands);

    // Verifica se existe um ID de terreno na URL (Deep Linking)
    const params = new URLSearchParams(window.location.search);
    const landIdParam = params.get('landId');
    if (landIdParam) {
        const id = parseInt(landIdParam, 10);
        if (!isNaN(id) && loadedLands.some(l => l.id === id)) {
            setSelectedLandId(id);
            setCurrentPage('land-details');
        }
    }
  }, []);

  const updateAndStoreLands = (newList: LandListing[]) => {
    setLandListings(newList);
    localStorage.setItem('landListings_v3', JSON.stringify(newList));
  };


  const navigateTo = (page: string, landId?: number) => {
    setCurrentPage(page);
    setSelectedLandId(landId || null);
    setEditingLand(null);
    window.scrollTo(0, 0);

    // Remove query params da URL ao navegar para evitar loop ou estado confuso ao recarregar
    if (window.location.search) {
        const url = new URL(window.location.href);
        url.search = '';
        window.history.pushState({}, '', url.toString());
    }
  };

  const handleAdminAccess = () => {
    setIsPasswordModalOpen(true);
  };

  const handlePasswordSubmit = async (password: string) => {
    // Hash SHA-256 da senha "admin123". 
    // Assim, a senha literal não fica exposta no código fonte.
    const targetHash = "240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9";

    try {
        // Converte a senha digitada para buffer
        const msgBuffer = new TextEncoder().encode(password);
        // Calcula o hash
        const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
        // Converte o buffer do hash para array de bytes
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        // Converte os bytes para string hex
        const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');

        if (hashHex === targetHash) {
          setIsPasswordModalOpen(false);
          navigateTo('admin');
        } else {
          alert("Senha incorreta!");
        }
    } catch (error) {
        console.error("Erro ao validar senha", error);
        alert("Erro ao processar validação.");
    }
  };
  
  // Funções CRUD para terrenos
  const handleAddLand = (newLand: Omit<LandListing, 'id'>) => {
    const landWithId = { ...newLand, id: Date.now() };
    updateAndStoreLands([...landListings, landWithId]);
    navigateTo('admin');
  };

  const handleUpdateLand = (updatedLand: LandListing) => {
    const updatedList = landListings.map(land =>
      land.id === updatedLand.id ? updatedLand : land
    );
    updateAndStoreLands(updatedList);
    navigateTo('admin');
  };

  const handleDeleteLand = (landId: number) => {
    if (window.confirm("Tem certeza que deseja excluir este terreno?")) {
        const updatedList = landListings.filter(land => land.id !== landId);
        updateAndStoreLands(updatedList);
    }
  };

  const openLandFormForEdit = (landId: number) => {
    const landToEdit = landListings.find(land => land.id === landId);
    if (landToEdit) {
      setEditingLand(landToEdit);
      setCurrentPage('land-form');
    }
  };
  
   const openLandFormForAdd = () => {
    setEditingLand(null);
    setCurrentPage('land-form');
  };


  const renderPage = () => {
    switch (currentPage) {
      case 'all-lands':
        return <AllLandsPage landListings={landListings} navigateTo={navigateTo} />;
      case 'land-details':
        if (selectedLandId) {
          return <LandDetailsPage landListings={landListings} landId={selectedLandId} navigateTo={navigateTo} />;
        }
        navigateTo('home');
        return null;
      case 'admin':
        return <AdminPage 
            landListings={landListings} 
            onAdd={openLandFormForAdd} 
            onEdit={openLandFormForEdit}
            onDelete={handleDeleteLand}
            navigateTo={navigateTo} 
        />;
      case 'land-form':
        return <LandForm 
            onSubmit={editingLand ? handleUpdateLand : handleAddLand}
            onCancel={() => navigateTo('admin')}
            initialData={editingLand}
        />;
      case 'home':
      default:
        return (
          <main>
            <Hero />
            <Services />
            <About />
            <Gallery />
            <LandSales landListings={landListings} navigateTo={navigateTo} />
            <CTA />
            <Contact />
          </main>
        );
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800 font-sans">
      <Header navigateTo={navigateTo} />
      {renderPage()}
      <Footer onAdminClick={handleAdminAccess} navigateTo={navigateTo} />
      
      <PasswordModal 
        isOpen={isPasswordModalOpen} 
        onClose={() => setIsPasswordModalOpen(false)} 
        onSubmit={handlePasswordSubmit} 
      />
    </div>
  );
};

export default App;
