import React, { useState } from 'react';
import { useAppContext } from '../App';
import { SectionHeader, Button } from '../components/UIComponents';
import { generateTryOnImage } from '../services/geminiService';
import { Wand2, Download, RefreshCw, AlertCircle, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';

const TryOnStudio: React.FC = () => {
  const { selectedModel, selectedItems, clearSelection } = useAppContext();
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [bgOption, setBgOption] = useState<'studio' | 'white' | 'pastel'>('studio');

  const handleGenerate = async () => {
    if (!selectedModel || selectedItems.length === 0) return;

    setIsGenerating(true);
    setError(null);

    try {
      // Construct a prompt based on options
      let promptDesc = "A photorealistic image of the child wearing the selected clothing items.";
      if (bgOption === 'white') promptDesc += " On a pure white background.";
      if (bgOption === 'pastel') promptDesc += " On a soft pastel colored aesthetic background.";
      if (bgOption === 'studio') promptDesc += " On a professional studio photography background with soft lighting.";

      // Pass array of processedUrls
      const clothingUrls = selectedItems.map(item => item.processedUrl);

      const result = await generateTryOnImage(
        selectedModel.base64 || selectedModel.imageUrl, 
        clothingUrls, 
        promptDesc
      );
      setGeneratedImage(result);
    } catch (err) {
      setError("Failed to generate image. Please try again or check your API Key.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = () => {
    if (generatedImage) {
      const link = document.createElement('a');
      link.href = generatedImage;
      link.download = `kiddykrafts-tryon-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  // Warning if selections are missing
  if (!selectedModel || selectedItems.length === 0) {
    return (
      <div className="text-center py-20">
        <SectionHeader title="Try-On Studio" />
        <div className="inline-block p-8 bg-yellow-50 border border-yellow-200 rounded-2xl max-w-lg">
          <AlertCircle className="w-12 h-12 text-yellow-600 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">Selections Required</h3>
          <p className="text-gray-600 mb-6">To enter the studio, you need to select a model and at least one clothing item.</p>
          <div className="flex justify-center gap-4">
             <Link to="/models">
                <Button variant="outline">Select Model {selectedModel && "✅"}</Button>
             </Link>
             <Link to="/wardrobe">
                <Button variant="outline">Select Clothes {selectedItems.length > 0 && `✅ (${selectedItems.length})`}</Button>
             </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <SectionHeader 
        title="Magic Studio" 
        subtitle="AI-powered virtual dressing room. Creating your outfit now."
      />

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Sidebar / Controls */}
        <div className="lg:col-span-4 space-y-6">
          {/* Selections Preview */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
             <h3 className="font-bold text-gray-900 mb-4 flex justify-between items-center">
               <span>Selection</span>
               <button onClick={clearSelection} className="text-xs text-red-500 hover:text-red-700 font-medium">Clear</button>
             </h3>
             
             <div className="space-y-4">
                {/* Model */}
                <div className="relative">
                   <div className="text-xs text-gray-500 mb-1 font-bold uppercase tracking-wider">Model</div>
                   <div className="relative rounded-lg overflow-hidden border border-gray-200 bg-gray-50">
                      {/* Fixed: Use object-contain and remove fixed height to support landscape models */}
                      <img 
                        src={selectedModel.imageUrl} 
                        alt="Model" 
                        className="w-full h-auto max-h-[300px] object-contain" 
                      />
                      <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-xs p-2 truncate">
                        {selectedModel.name}
                      </div>
                   </div>
                   <Link to="/models" className="absolute top-0 right-0 bg-white rounded-bl-lg px-2 py-1 text-xs border-l border-b border-gray-200 hover:bg-gray-50">Change</Link>
                </div>

                {/* Clothes Stack */}
                <div>
                    <div className="flex justify-between items-end mb-1">
                      <div className="text-xs text-gray-500 font-bold uppercase tracking-wider">Outfit ({selectedItems.length})</div>
                      <Link to="/wardrobe" className="text-xs text-brand-600 hover:text-brand-700">+ Add Items</Link>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {selectedItems.map((item, idx) => (
                        <div key={item.id} className="relative aspect-square bg-gray-50 rounded border border-gray-200 p-1">
                           <img src={item.processedUrl} alt={item.name} className="w-full h-full object-contain" />
                           <div className="absolute -top-1 -right-1 w-4 h-4 bg-brand-500 text-white text-[10px] flex items-center justify-center rounded-full font-bold border border-white">
                             {idx + 1}
                           </div>
                        </div>
                      ))}
                    </div>
                </div>
             </div>
          </div>

          {/* Config */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
             <h3 className="font-bold text-gray-900 mb-4">Settings</h3>
             
             <div className="space-y-3">
                <label className="block text-sm font-medium text-gray-700">Background Style</label>
                <div className="flex flex-col gap-2">
                   {['studio', 'white', 'pastel'].map(opt => (
                      <button 
                        key={opt}
                        onClick={() => setBgOption(opt as any)}
                        className={`flex items-center justify-between px-4 py-3 rounded-lg border ${bgOption === opt ? 'border-brand-500 bg-brand-50 text-brand-700' : 'border-gray-200 hover:bg-gray-50'}`}
                      >
                         <span className="capitalize">{opt}</span>
                         {bgOption === opt && <div className="w-2 h-2 rounded-full bg-brand-500"></div>}
                      </button>
                   ))}
                </div>
             </div>
          </div>

          {/* Generate Button */}
          <Button 
             onClick={handleGenerate} 
             disabled={isGenerating} 
             className="w-full py-4 text-lg shadow-xl shadow-brand-200"
             isLoading={isGenerating}
          >
             {isGenerating ? 'Processing...' : 'Generate Try-On'} <Wand2 className="ml-2 w-5 h-5" />
          </Button>

          {error && (
             <div className="p-4 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100">
                {error}
             </div>
          )}
        </div>

        {/* Main Preview Area */}
        <div className="lg:col-span-8">
           <div className="bg-gray-100 rounded-3xl h-[600px] flex items-center justify-center overflow-hidden relative border-2 border-gray-200 border-dashed">
              
              {generatedImage ? (
                 <img src={generatedImage} alt="Generated Try-On" className="w-full h-full object-contain animate-in fade-in duration-700" />
              ) : (
                 <div className="text-center p-8 opacity-50">
                    {isGenerating ? (
                       <div className="flex flex-col items-center">
                          <div className="w-16 h-16 border-4 border-brand-200 border-t-brand-600 rounded-full animate-spin mb-4"></div>
                          <p className="text-lg font-medium text-brand-800">Mixing outfits...</p>
                          <p className="text-sm text-gray-500">This might take a few seconds.</p>
                       </div>
                    ) : (
                       <div className="flex flex-col items-center">
                          <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mb-4 text-gray-400">
                             <Layers className="w-10 h-10" />
                          </div>
                          <p className="text-lg font-medium text-gray-400">Ready to Generate</p>
                          <p className="text-sm text-gray-400 mt-2">Selected {selectedItems.length} clothing items</p>
                       </div>
                    )}
                 </div>
              )}

              {/* Image Actions Overlay */}
              {generatedImage && !isGenerating && (
                 <div className="absolute bottom-6 right-6 flex gap-3">
                    <Button variant="outline" className="shadow-lg bg-white" onClick={handleGenerate}>
                       <RefreshCw className="w-4 h-4 mr-2" /> Regenerate
                    </Button>
                    <Button className="shadow-lg" onClick={handleDownload}>
                       <Download className="w-4 h-4 mr-2" /> Download
                    </Button>
                 </div>
              )}
           </div>
        </div>
      </div>
    </div>
  );
};

export default TryOnStudio;