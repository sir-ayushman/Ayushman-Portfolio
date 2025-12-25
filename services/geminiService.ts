
import { GoogleGenAI } from "@google/genai";

export class GeminiService {
  private getClient() {
    return new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async editImage(base64Image: string, prompt: string, mimeType: string): Promise<string | null> {
    try {
      const ai = this.getClient();
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            {
              inlineData: {
                data: base64Image.split(',')[1] || base64Image,
                mimeType: mimeType,
              },
            },
            {
              text: prompt,
            },
          ],
        },
      });

      if (response.candidates && response.candidates[0]?.content?.parts) {
        for (const part of response.candidates[0].content.parts) {
          if (part.inlineData) {
            return `data:image/png;base64,${part.inlineData.data}`;
          }
        }
      }
      return null;
    } catch (error) {
      console.error("Gemini Image Edit Error:", error);
      throw error;
    }
  }

  async getPromptSuggestions(base64Image: string, mimeType: string): Promise<string[]> {
    try {
      const ai = this.getClient();
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: {
          parts: [
            {
              inlineData: {
                data: base64Image.split(',')[1] || base64Image,
                mimeType: mimeType,
              },
            },
            {
              text: "Analyze this image and suggest 4 creative, high-end artistic transformation prompts for an AI image editor. Each suggestion should be a short, punchy phrase (e.g., 'Cyberpunk neon overhaul', 'Dreamy oil painting texture'). Return only the suggestions as a comma-separated list.",
            },
          ],
        },
        config: {
          temperature: 0.8,
        }
      });
      
      const text = response.text || "";
      return text.split(',').map(s => s.trim().replace(/^["']|["']$/g, '')).filter(s => s.length > 0).slice(0, 4);
    } catch (error) {
      console.error("Prompt Suggestions Error:", error);
      return ["Cyberpunk neon aesthetic", "Vintage film grain", "Surreal dreamscape", "Minimalist vector art"];
    }
  }

  async getDailyInsight(): Promise<string> {
    try {
      const ai = this.getClient();
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: "Generate a short, inspiring tech-related quote or a witty developer joke. Keep it under 15 words.",
        config: {
          temperature: 0.9,
          topP: 0.95,
        }
      });
      return response.text || "Coding is like magic, but with more bugs.";
    } catch (error) {
      console.error("Daily Insight Error:", error);
      return "Stay curious. Keep building.";
    }
  }

  async syncLinkedInData(profileUrl: string) {
    try {
      const ai = this.getClient();
      const prompt = `Search for professional information for Ayushman Kumar Mantri: ${profileUrl}. 
      Extract experience and certifications. Return strictly as JSON.`;

      const response = await ai.models.generateContent({
        model: "gemini-3-pro-preview",
        contents: prompt,
        config: {
          tools: [{ googleSearch: {} }],
          responseMimeType: "application/json",
        },
      });

      return {
        data: JSON.parse(response.text || '{}'),
        sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || []
      };
    } catch (error) {
      console.error("LinkedIn Sync Error:", error);
      throw error;
    }
  }
}

export const geminiService = new GeminiService();
