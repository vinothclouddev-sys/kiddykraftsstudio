import React, { useRef } from 'react';
import { useAppContext } from '../App';
import { Card, SectionHeader, Button } from '../components/UIComponents';
import { Upload, Trash2, Check, Scissors, Layers, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Wardrobe: React.FC = () => {
  const { wardrobe, selectedItems, toggleClothingItem, addClothing, deleteClothing } = useAppContext();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      addClothing(e.target.files[0]);
    }
  };

  return (
    <div>
      <SectionHeader 
        title="Your Wardrobe" 
        subtitle="Upload and select multiple items to create a complete outfit (e.g., Top + Bottom + Hat)."
      />

      {/* Sticky Status Bar for Multi-Select */}
      {selectedItems.length > 0 && (
        <div className="sticky top-20 z-40 bg-brand-900 text-white rounded-lg shadow-xl p-4 mb-6 flex items-center justify-between animate-in fade-in slide-in-from-top-2">
          <div className="flex items-center gap-3">
             <div className="bg-white text-brand-900 font-bold w-8 h-8 rounded-full flex items-center justify-center">
                {selectedItems.length}
             </div>
             <span className="font-medium">Items selected for Try-On</span>
          </div>
          <Button variant="secondary" className="text-sm py-2 px-4 h-auto" onClick={() => navigate('/studio')}>
             Go to Studio <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      )}

      {/* Upload Area */}
      <div className="bg-white border-2 border-dashed border-brand-200 rounded-xl p-8 mb-12 text-center hover:border-brand-400 transition-colors group cursor-pointer"
           onClick={() => fileInputRef.current?.click()}>
        <input 
          type="file" 
          ref={fileInputRef} 
          className="hidden" 
          accept="image/*"
          onChange={handleFileChange}
        />
        <div className="w-16 h-16 bg-brand-50 text-brand-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
          <Upload className="w-8 h-8" />
        </div>
        <h3 className="text-lg font-bold text-gray-900">Upload New Clothing</h3>
        <p className="text-sm text-gray-500 mt-1">Supports PNG, JPG. Automatic background removal included.</p>
      </div>

      {/* Clothing Grid */}
      {wardrobe.length === 0 ? (
        <div className="text-center text-gray-500 py-12">No items in wardrobe. Upload one to get started!</div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {wardrobe.map((item) => {
             const isSelected = selectedItems.some(i => i.id === item.id);
             const selectionIndex = selectedItems.findIndex(i => i.id === item.id) + 1;

             return (
              <Card 
                key={item.id} 
                selected={isSelected}
                className="relative group cursor-pointer"
                onClick={() => toggleClothingItem(item)}
              >
                <div className="aspect-square p-4 bg-white flex items-center justify-center relative">
                   {/* Pattern background */}
                   <div className="absolute inset-0 opacity-10" style={{backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)', backgroundSize: '10px 10px'}}></div>
                   
                   <img 
                      src={item.processedUrl} 
                      alt={item.name}
                      className="max-h-full max-w-full object-contain relative z-10 transition-transform group-hover:scale-105"
                   />
                   
                   {isSelected && (
                      <div className="absolute top-2 right-2 bg-brand-500 text-white w-8 h-8 flex items-center justify-center font-bold rounded-full z-20 shadow-md border-2 border-white">
                        {selectionIndex}
                      </div>
                   )}
                </div>

                <div className="px-3 py-2 border-t border-gray-100">
                  <div className="flex justify-between items-center mb-2">
                     <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">{item.type}</span>
                     <div className="flex items-center text-xs text-green-600 bg-green-50 px-1.5 py-0.5 rounded">
                        <Scissors className="w-3 h-3 mr-1" /> Cleaned
                     </div>
                  </div>
                  <h4 className="font-medium text-sm text-gray-900 truncate" title={item.name}>{item.name}</h4>
                  
                  <div className="mt-3 flex gap-2">
                    <button 
                      onClick={(e) => { e.stopPropagation(); deleteClothing(item.id); }}
                      className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <button 
                       className={`flex-1 text-xs font-medium py-1.5 rounded transition-colors ${isSelected ? 'bg-brand-100 text-brand-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                    >
                       {isSelected ? 'Selected' : 'Select'}
                    </button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Wardrobe;
