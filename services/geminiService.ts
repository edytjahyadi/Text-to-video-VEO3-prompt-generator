
import { GoogleGenAI, Type } from "@google/genai";
import type { GeneratedPrompts } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export async function generatePrompts(basePrompt: string): Promise<GeneratedPrompts> {
  if (!API_KEY) {
    throw new Error("Gemini API key is not configured.");
  }
  
  try {
    const prompt = `
      Based on the following detailed scene description, provide two outputs:
      1. A natural, flowing translation of the description into Bahasa Indonesia.
      2. A structured JSON object representing the key elements of the scene.

      Scene Description: "${basePrompt}"
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            indonesianPrompt: {
              type: Type.STRING,
              description: "A natural translation of the scene into Bahasa Indonesia.",
            },
            jsonPrompt: {
              type: Type.OBJECT,
              properties: {
                scene: { type: Type.STRING },
                style: { type: Type.STRING },
                lighting: { type: Type.STRING },
                camera: { 
                    type: Type.OBJECT,
                    properties: {
                        angle: { type: Type.STRING },
                        shotType: { type: Type.STRING }
                    }
                },
                characters: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.INTEGER },
                      description: { type: Type.STRING },
                      details: { 
                        type: Type.OBJECT,
                        properties: {
                           race: { type: Type.STRING },
                           gender: { type: Type.STRING },
                           age: { type: Type.STRING },
                           outfit: { type: Type.STRING },
                           hairstyle: { type: Type.STRING },
                           voice: { type: Type.STRING },
                        }
                      }
                    }
                  }
                },
                dialogue: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      characterId: { type: Type.INTEGER },
                      line: { type: Type.STRING }
                    }
                  }
                }
              }
            }
          }
        },
      },
    });

    const text = response.text.trim();
    const parsed = JSON.parse(text);

    return {
      indonesian: parsed.indonesianPrompt || 'Translation failed.',
      json: JSON.stringify(parsed.jsonPrompt, null, 2) || '{ "error": "JSON generation failed." }',
    };
  } catch (error) {
    console.error('Error calling Gemini API:', error);
    throw new Error('Failed to communicate with the Gemini API.');
  }
}
