import React from 'react';

export interface BabyModel {
  id: string;
  name: string;
  ageGroup: '0-2' | '3-5' | '6-8';
  imageUrl: string;
  base64?: string; // For uploaded or fetched images
  isFavorite: boolean;
}

export interface ClothingItem {
  id: string;
  name: string;
  type: 't-shirt' | 'frock' | 'romper' | 'onesie' | 'pants' | 'accessory';
  originalUrl: string; // base64 data uri
  processedUrl: string; // base64 data uri (bg removed)
}

export interface AppContextType {
  selectedModel: BabyModel | null;
  setSelectedModel: (model: BabyModel | null) => void;
  selectedItems: ClothingItem[]; // Changed from selectedCloth
  toggleClothingItem: (cloth: ClothingItem) => void; // Changed from setSelectedCloth
  clearSelection: () => void;
  models: BabyModel[];
  setModels: React.Dispatch<React.SetStateAction<BabyModel[]>>;
  wardrobe: ClothingItem[];
  setWardrobe: React.Dispatch<React.SetStateAction<ClothingItem[]>>;
  addClothing: (file: File) => Promise<void>;
  addModel: (file: File) => Promise<void>; // New function
  deleteClothing: (id: string) => void;
  toggleFavoriteModel: (id: string) => void;
}
