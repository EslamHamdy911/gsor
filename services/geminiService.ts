import { GoogleGenAI, Type } from "@google/genai";
import { PitchGenerationResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const refinePitchWithAI = async (rawIdea: string): Promise<PitchGenerationResult> => {
  const modelId = "gemini-2.5-flash"; // Efficient for text processing
  
  const prompt = `
    You are an expert business consultant and social impact analyst helping low-income entrepreneurs in the Arab world.
    
    Take the following raw idea (which might be simple or unstructured) and turn it into a professional pitch.
    The output MUST be in Arabic.

    Raw Idea: "${rawIdea}"

    Return a JSON object with the following structure:
    - title: A catchy, professional title in Arabic.
    - shortDescription: A 2-sentence hook in Arabic.
    - fullPitch: A structured markdown string in Arabic covering the Problem, Solution, and Business Model.
    - socialImpact: A description of how this benefits society/humanity in Arabic.
    - category: One of [Agriculture, Technology, Handicrafts, Education, Health, Services].
    - suggestedFundingGoal: A reasonable estimated number in USD (integer only).
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            shortDescription: { type: Type.STRING },
            fullPitch: { type: Type.STRING },
            socialImpact: { type: Type.STRING },
            category: { type: Type.STRING },
            suggestedFundingGoal: { type: Type.INTEGER },
          },
          required: ["title", "shortDescription", "fullPitch", "socialImpact", "category", "suggestedFundingGoal"],
        },
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as PitchGenerationResult;
  } catch (error) {
    console.error("Error generating pitch:", error);
    throw error;
  }
};