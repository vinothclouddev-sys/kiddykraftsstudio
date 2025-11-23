import React, { useState, useEffect, createContext, useContext } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import { AppContextType, BabyModel, ClothingItem } from './types';
import Dashboard from './pages/Dashboard';
import ModelLibrary from './pages/ModelLibrary';
import Wardrobe from './pages/Wardrobe';
import TryOnStudio from './pages/TryOnStudio';
import { 
  fetchModels, 
  fetchWardrobe, 
  createModel, 
  createClothingItem, 
  deleteClothingItem, 
  toggleModelFavorite, 
  uploadImageToStorage
} from './services/supabase';
import { AlertCircle } from 'lucide-react';
import { Button } from './components/UIComponents';

export const AppContext = createContext<AppContextType | undefined>(undefined);

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppContextProvider');
  return context;
};

const App: React.FC = () => {
  const [models, setModels] = useState<BabyModel[]>([]);
  const [wardrobe, setWardrobe] = useState<ClothingItem[]>([]);
  const [selectedModel, setSelectedModel] = useState<BabyModel | null>(null);
  const [selectedItems, setSelectedItems] = useState<ClothingItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize data from Supabase
  useEffect(() => {
    const loadData = async () => {
      try {
        const [modelsData, wardrobeData] = await Promise.all([
          fetchModels(),
          fetchWardrobe()
        ]);
        setModels(modelsData);
        setWardrobe(wardrobeData);
      } catch (error) {
        console.error("Failed to fetch data from Supabase:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  const addClothing = async (file: File) => {
    try {
      // 1. Upload Image
      const publicUrl = await uploadImageToStorage(file);
      
      // 2. Save to DB
      const newItem = await createClothingItem({
        name: file.name.split('.')[0],
        type: 't-shirt', // Default, could be enhanced with UI selector
        originalUrl: publicUrl,
        processedUrl: publicUrl, // In a real app, we might process background here
      });

      // 3. Update State
      setWardrobe(prev => [newItem, ...prev]);
    } catch (error) {
      console.error("Error adding clothing", error);
      alert("Failed to upload clothing. Please check console.");
    }
  };

  const addModel = async (file: File) => {
    try {
      // 1. Upload Image
      const publicUrl = await uploadImageToStorage(file);

      // 2. Save to DB
      const newModel = await createModel({
        name: file.name.split('.')[0],
        ageGroup: '0-2', // Default
        imageUrl: publicUrl,
      });

      // 3. Update State
      setModels(prev => [newModel, ...prev]);
    } catch (error) {
      console.error("Error adding model", error);
      alert("Failed to upload model. Please check console.");
    }
  };

  const deleteClothing = async (id: string) => {
    try {
      await deleteClothingItem(id);
      setWardrobe(prev => prev.filter(item => item.id !== id));
      setSelectedItems(prev => prev.filter(item => item.id !== id));
    } catch (error) {
      console.error("Error deleting item", error);
    }
  };

  const toggleFavoriteModel = async (id: string) => {
    const model = models.find(m => m.id === id);
    if (!model) return;

    // Optimistic UI update
    setModels(prev => prev.map(m => m.id === id ? { ...m, isFavorite: !m.isFavorite } : m));

    try {
      await toggleModelFavorite(id, model.isFavorite);
    } catch (error) {
      // Revert if failed
      console.error("Error toggling favorite", error);
      setModels(prev => prev.map(m => m.id === id ? { ...m, isFavorite: model.isFavorite } : m));
    }
  };

  const toggleClothingItem = (item: ClothingItem) => {
    setSelectedItems(prev => {
      const exists = prev.find(i => i.id === item.id);
      if (exists) {
        return prev.filter(i => i.id !== item.id);
      }
      return [...prev, item];
    });
  };

  const clearSelection = () => {
    setSelectedItems([]);
  };

  return (
    <AppContext.Provider value={{
      selectedModel, setSelectedModel,
      selectedItems, toggleClothingItem, clearSelection,
      models, setModels,
      wardrobe, setWardrobe,
      addClothing, addModel,
      deleteClothing,
      toggleFavoriteModel
    }}>
      <HashRouter>
        <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
          <Navbar />
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {isLoading ? (
               <div className="flex h-64 items-center justify-center">
                 <div className="w-8 h-8 border-4 border-brand-200 border-t-brand-600 rounded-full animate-spin"></div>
               </div>
            ) : (
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/models" element={<ModelLibrary />} />
                <Route path="/wardrobe" element={<Wardrobe />} />
                <Route path="/studio" element={<TryOnStudio />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            )}
          </main>
          
          <footer className="bg-brand-900 text-brand-100 py-12 mt-12">
            <div className="max-w-7xl mx-auto px-4 text-center">
              <p className="mb-4 font-bold text-xl">KiddyKrafts</p>
              <p className="text-sm opacity-70">Copyright ©2025 KiddyKrafts. All Rights Reserved.</p>
            </div>
          </footer>
        </div>
      </HashRouter>
    </AppContext.Provider>
  );
};

export default App;