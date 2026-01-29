
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY || ""
});

export const getQuickFitnessTip = async (goal: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Give a quick, high-energy 2-sentence fitness tip for someone in Ludhiana, Punjab wanting to ${goal}. Keep it motivational and friendly. Mention that for a full plan they should contact Prime Gym owner on WhatsApp.`,
      config: {
        temperature: 0.7,
        topP: 0.8,
      }
    });

    return response.text || "Push your limits every single day! Chat with us on WhatsApp to start your transformation at Prime Gym.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Transform your body today! Connect with Prime Gym on WhatsApp for a personalized plan.";
  }
};
