import { GoogleGenAI, Modality } from "@google/genai";

// Helper to convert URL to base64 if needed
const ensureBase64 = async (input: string): Promise<string> => {
  // Check if input is already a base64 data URI
  if (input.startsWith('data:')) {
    return input;
  }

  // If it's a URL, fetch it and convert to blob then base64
  try {
    const response = await fetch(input);
    if (!response.ok) {
      throw new Error(`Failed to fetch image from URL: ${response.statusText}`);
    }
    const blob = await response.blob();
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          resolve(reader.result);
        } else {
          reject(new Error('Failed to convert blob to base64.'));
        }
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  } catch (error) {
    console.error("Error in ensureBase64:", error);
    throw new Error("Could not process image URL. Please try uploading an image instead.");
  }
};

// Helper to parse base64 string to extract mimeType and raw data
const parseBase64Data = (base64String: string) => {
  const match = base64String.match(/^data:([a-zA-Z0-9]+\/[a-zA-Z0-9-.+]+);base64,(.+)$/);
  if (match) {
    return {
      mimeType: match[1],
      data: match[2]
    };
  }
  // Fallback if the string is just raw base64
  return {
    mimeType: 'image/jpeg',
    data: base64String.replace(/^data:image\/\w+;base64,/, '') 
  };
};

export const generateTryOnImage = async (
  modelInput: string, 
  clothInputs: string[], // Changed to array 
  description: string = "A photorealistic image"
): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // Ensure model input is valid Base64 Data URI
    const modelBase64Full = await ensureBase64(modelInput);
    const modelData = parseBase64Data(modelBase64Full);

    // Ensure all cloth inputs are valid Base64
    const clothBase64Fulls = await Promise.all(clothInputs.map(input => ensureBase64(input)));
    const clothDatas = clothBase64Fulls.map(parseBase64Data);

    const prompt = `
      You are an expert fashion photo editor.
      Task: Generate a photorealistic image of the child from the first image wearing ALL the clothing items/accessories provided in the subsequent images.
      
      Requirements:
      1. Preserve the child's face, identity, skin tone, body pose, and lighting EXACTLY as they appear in the first image.
      2. Apply the clothing items (e.g., top, bottom, hat, glasses) naturally.
      3. Layer the items correctly (e.g., glasses on face, shirt on torso, pants on legs).
      4. The clothing must wrap naturally around the child's body, respecting wrinkles, shadows, and physics.
      5. The background should remain consistent or be a clean, high-quality studio background based on the scene description: ${description}
      6. Output ONLY the image.
    `;

    // Construct the parts array: Model first, then all clothing items, then prompt
    const parts = [
      {
        inlineData: {
          mimeType: modelData.mimeType,
          data: modelData.data,
        },
      },
      ...clothDatas.map(c => ({
        inlineData: {
          mimeType: c.mimeType,
          data: c.data,
        },
      })),
      {
        text: prompt,
      },
    ];

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: parts,
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    // Extract image
    const part = response.candidates?.[0]?.content?.parts?.[0];
    if (part && part.inlineData && part.inlineData.data) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
    
    throw new Error("No image generated");
  } catch (error) {
    console.error("Gemini Generation Error:", error);
    throw error;
  }
};

// Simulating background removal or enhancement using Gemini 
export const cleanClothingImage = async (imageBase64: string): Promise<string> => {
  return new Promise((resolve) => {
     setTimeout(() => resolve(imageBase64), 1000);
  });
};
