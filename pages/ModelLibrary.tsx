import React, { useState, useRef } from 'react';
import { useAppContext } from '../App';
import { Card, SectionHeader, Button } from '../components/UIComponents';
import { Heart, Check, Upload } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ModelLibrary: React.FC = () => {
  const { models, selectedModel, setSelectedModel, toggleFavoriteModel, addModel } = useAppContext();
  const [filterAge, setFilterAge] = useState<string>('all');
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const filteredModels = filterAge === 'all' 
    ? models 
    : models.filter(m => m.ageGroup === filterAge);

  const handleSelect = (model: typeof models[0]) => {
    setSelectedModel(model);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      addModel(e.target.files[0]);
    }
  };

  return (
    <div>
      <SectionHeader 
        title="Baby Model Library" 
        subtitle="Choose the perfect model for your clothing line or upload your own."
      />

      {/* Filters */}
      <div className="flex justify-center gap-2 mb-8 flex-wrap">
        {['all', '0-2', '3-5', '6-8'].map(age => (
          <button
            key={age}
            onClick={() => setFilterAge(age)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              filterAge === age 
              ? 'bg-brand-600 text-white shadow-md' 
              : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            {age === 'all' ? 'All Ages' : `${age} Years`}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        
        {/* Upload New Model Card */}
        <div 
          className="bg-white border-2 border-dashed border-brand-300 rounded-2xl overflow-hidden flex flex-col items-center justify-center aspect-[3/4] cursor-pointer hover:bg-brand-50 transition-colors group"
          onClick={() => fileInputRef.current?.click()}
        >
           <input 
            type="file" 
            ref={fileInputRef} 
            className="hidden" 
            accept="image/*"
            onChange={handleFileChange}
          />
          <div className="bg-brand-100 p-4 rounded-full mb-3 group-hover:scale-110 transition-transform">
             <Upload className="w-8 h-8 text-brand-600" />
          </div>
          <h3 className="font-bold text-brand-700">Upload Model</h3>
          <p className="text-xs text-gray-500 mt-1">Your own photo</p>
        </div>

        {filteredModels.map((model) => {
          const isSelected = selectedModel?.id === model.id;
          return (
            <Card 
              key={model.id} 
              selected={isSelected}
              className="group relative flex flex-col h-full"
              onClick={() => handleSelect(model)}
            >
              <div className="aspect-[3/4] overflow-hidden bg-gray-100 relative">
                <img 
                  src={model.imageUrl} 
                  alt={model.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <button 
                  onClick={(e) => { e.stopPropagation(); toggleFavoriteModel(model.id); }}
                  className="absolute top-3 right-3 p-2 rounded-full bg-white/80 hover:bg-white text-gray-500 hover:text-red-500 transition-colors shadow-sm backdrop-blur-sm"
                >
                  <Heart className={`w-5 h-5 ${model.isFavorite ? 'fill-red-500 text-red-500' : ''}`} />
                </button>
                
                {isSelected && (
                   <div className="absolute inset-0 bg-brand-900/20 flex items-center justify-center">
                      <div className="bg-brand-500 text-white p-3 rounded-full shadow-lg">
                        <Check className="w-8 h-8" />
                      </div>
                   </div>
                )}
              </div>
              
              <div className="p-4 flex flex-col flex-grow">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-gray-900">{model.name}</h3>
                  <span className="text-xs font-medium bg-gray-100 text-gray-600 px-2 py-1 rounded-md">
                    {model.ageGroup} yrs
                  </span>
                </div>
                
                <div className="mt-auto pt-4">
                   {isSelected ? (
                     <div className="flex gap-2">
                        <Button className="w-full" onClick={(e) => { e.stopPropagation(); navigate('/wardrobe'); }}>
                           Next: Wardrobe
                        </Button>
                     </div>
                   ) : (
                     <button 
                        onClick={() => handleSelect(model)}
                        className="w-full py-2 border border-brand-500 text-brand-600 font-medium rounded-lg hover:bg-brand-50 transition-colors"
                     >
                       Select Model
                     </button>
                   )}
                </div>
              </div>
            </Card>
          );
        })}
      </div>
      
      {/* Pagination Dummy */}
      <div className="mt-12 flex justify-center">
         <nav className="flex gap-2">
            <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 disabled:opacity-50" disabled>&laquo;</button>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-brand-600 text-white font-bold">1</button>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50">2</button>
            <button className="w-10 h-10 flex items-center justify-center rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50">&raquo;</button>
         </nav>
      </div>
    </div>
  );
};

export default ModelLibrary;
