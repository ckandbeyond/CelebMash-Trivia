import { GoogleGenAI } from "@google/genai";
import { Celebrity } from '../types';

// Use standard API key from environment
const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateMashupImage = async (parentA: Celebrity, parentB: Celebrity): Promise<string> => {
  if (!apiKey) {
    throw new Error("API Key is missing.");
  }

  const model = 'gemini-2.5-flash-image';

  // Construct a prompt that encourages a high-quality "mashup" portrait
  // Phrased to focus on a "fictional person" to help with safety filters
  const prompt = `
    Create a high-quality, photorealistic portrait of a fictional person who looks like a perfect genetic combination of ${parentA.name} and ${parentB.name}.
    The face should blend their distinctive features (eyes, nose, jawline, hair) 50/50.
    The person should look like a real human being, front-facing, with neutral studio lighting.
    Do not generate two people. Generate one person who is the hypothetical offspring.
    Focus on facial realism.
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    const candidates = response.candidates;
    if (!candidates || candidates.length === 0) {
      throw new Error("No response candidates from AI.");
    }

    const candidate = candidates[0];

    // Safety check: content is undefined if the model refuses to generate (safety block)
    if (!candidate.content) {
      const reason = candidate.finishReason || 'UNKNOWN';
      throw new Error(`Generation blocked by safety filters (Reason: ${reason}). The model refused to mix these celebrities.`);
    }

    const parts = candidate.content.parts;
    if (!parts || parts.length === 0) {
      throw new Error("Response contained no content parts.");
    }

    for (const part of parts) {
      if (part.inlineData && part.inlineData.data) {
        const base64Data = part.inlineData.data;
        const mimeType = part.inlineData.mimeType || 'image/png';
        return `data:${mimeType};base64,${base64Data}`;
      }
    }

    throw new Error("No image data found in response. The model might have returned text only.");

  } catch (error) {
    console.error("Gemini Generation Error:", error);
    throw error;
  }
};