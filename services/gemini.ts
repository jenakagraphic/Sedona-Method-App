import { GoogleGenAI } from "@google/genai";
import { AI_SYSTEM_INSTRUCTION } from '../constants';

// Initialize the API client
// Note: In a real production app, ensure process.env.API_KEY is properly configured
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateFacilitatorResponse = async (
  history: { role: 'user' | 'model'; text: string }[],
  userMessage: string
): Promise<string> => {
  try {
    const contents = history.map(msg => ({
      role: msg.role,
      parts: [{ text: msg.text }]
    }));

    // Add current user message
    contents.push({
      role: 'user',
      parts: [{ text: userMessage }]
    });

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: contents,
      config: {
        systemInstruction: AI_SYSTEM_INSTRUCTION,
        temperature: 0.7, // Balanced for calm guidance
      }
    });

    return response.text || "Maaf, saya tidak dapat memproses respons saat ini. Silakan coba lagi atau gunakan mode manual.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Terjadi kesalahan koneksi. Silakan coba teknik pelepasan manual.";
  }
};
