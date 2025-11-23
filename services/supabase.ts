import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { BabyModel, ClothingItem } from '../types';

// Initialize Supabase Client with provided credentials
const supabaseUrl = 'https://jmouynvzyweczbbedtnw.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imptb3V5bnZ6eXdlY3piYmVkdG53Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM4OTkyMzUsImV4cCI6MjA3OTQ3NTIzNX0.5TMUGjbsC9xk1LZFwXeToeJ3XikMSpdeJPg3-509UOE';

const supabase: SupabaseClient = createClient(supabaseUrl, supabaseKey);

export const isSupabaseConfigured = (): boolean => {
  return true;
};

// Helper to ensure client exists before operations
const getClient = () => {
  return supabase;
};

// --- Storage Helpers ---

export const uploadImageToStorage = async (file: File): Promise<string> => {
  const client = getClient();
  const fileExt = file.name.split('.').pop();
  const fileName = `${Math.random().toString(36).substring(2)}_${Date.now()}.${fileExt}`;
  const filePath = `${fileName}`;

  const { data, error } = await client.storage
    .from('images')
    .upload(filePath, file);

  if (error) {
    throw error;
  }

  const { data: publicData } = client.storage
    .from('images')
    .getPublicUrl(filePath);

  return publicData.publicUrl;
};

// --- Models ---

export const fetchModels = async (): Promise<BabyModel[]> => {
  const client = getClient();
  const { data, error } = await client
    .from('models')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  
  // Map snake_case DB to camelCase Types
  return data.map((item: any) => ({
    id: item.id,
    name: item.name,
    ageGroup: item.age_group,
    imageUrl: item.image_url,
    isFavorite: item.is_favorite,
  }));
};

export const createModel = async (model: Omit<BabyModel, 'id' | 'isFavorite' | 'base64'>): Promise<BabyModel> => {
  const client = getClient();
  const { data, error } = await client
    .from('models')
    .insert([{
      name: model.name,
      age_group: model.ageGroup,
      image_url: model.imageUrl,
      is_favorite: false
    }])
    .select()
    .single();

  if (error) throw error;

  return {
    id: data.id,
    name: data.name,
    ageGroup: data.age_group,
    imageUrl: data.image_url,
    isFavorite: data.is_favorite
  };
};

export const toggleModelFavorite = async (id: string, currentStatus: boolean): Promise<void> => {
  const client = getClient();
  const { error } = await client
    .from('models')
    .update({ is_favorite: !currentStatus })
    .eq('id', id);

  if (error) throw error;
};

// --- Wardrobe ---

export const fetchWardrobe = async (): Promise<ClothingItem[]> => {
  const client = getClient();
  const { data, error } = await client
    .from('wardrobe')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;

  return data.map((item: any) => ({
    id: item.id,
    name: item.name,
    type: item.type,
    originalUrl: item.original_url,
    processedUrl: item.processed_url
  }));
};

export const createClothingItem = async (item: Omit<ClothingItem, 'id'>): Promise<ClothingItem> => {
  const client = getClient();
  const { data, error } = await client
    .from('wardrobe')
    .insert([{
      name: item.name,
      type: item.type,
      original_url: item.originalUrl,
      processed_url: item.processedUrl
    }])
    .select()
    .single();

  if (error) throw error;

  return {
    id: data.id,
    name: data.name,
    type: data.type,
    originalUrl: data.original_url,
    processedUrl: data.processed_url
  };
};

export const deleteClothingItem = async (id: string): Promise<void> => {
  const client = getClient();
  const { error } = await client
    .from('wardrobe')
    .delete()
    .eq('id', id);

  if (error) throw error;
};