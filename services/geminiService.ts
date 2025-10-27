

import { GoogleGenAI, Type } from "@google/genai";
import type { FullAnalysisResponse, AnalysisResult, GroundingSource } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

const analysisSchema = {
  type: Type.OBJECT,
  properties: {
    classification: {
      type: Type.STRING,
      description: "Classify the text as 'Likely Real', 'Likely Fake', or 'Uncertain'.",
      enum: ['Likely Real', 'Likely Fake', 'Uncertain'],
    },
    confidence: {
      type: Type.INTEGER,
      description: "A confidence score from 0 to 100 on the classification.",
    },
    reasoning: {
      type: Type.STRING,
      description: "A detailed, neutral, and objective explanation for the classification, citing specific elements from the text and search results. Explain why it might be real or fake.",
    },
    topic: {
        type: Type.STRING,
        description: "The main topic or category of the news article (e.g., 'Politics', 'Technology', 'Health')."
    },
    keywords: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: "A list of 5-7 key terms or entities found in the article."
    },
    sentiment: {
      type: Type.STRING,
      description: "The overall sentiment of the article.",
      enum: ['Positive', 'Negative', 'Neutral'],
    },
    bias: {
      type: Type.STRING,
      description: "The potential political bias of the article.",
      enum: ['Left-Leaning', 'Right-Leaning', 'Center', 'Not Applicable'],
    },
  },
  required: ["classification", "confidence", "reasoning", "topic", "keywords", "sentiment", "bias"],
};

export const analyzeNews = async (article: string, language: string): Promise<FullAnalysisResponse> => {
  if (!article.trim()) {
    throw new Error("Article text cannot be empty.");
  }

  const prompt = `
    As an expert fact-checker, analyze the following news article for authenticity. Your analysis must be objective and based on verifiable information from the web.
    The article is in ${language}. Provide your analysis in ${language}.

    Article:
    ---
    ${article}
    ---

    Perform a thorough analysis and return your findings in the specified JSON format.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        // FIX: `responseMimeType` and `responseSchema` are not allowed when using the `googleSearch` tool.
        // The prompt instructs the model to return JSON, and the surrounding try/catch will handle potential parsing errors.
        tools: [{googleSearch: {}}],
      },
    });

    const jsonText = response.text.trim();
    const analysis = JSON.parse(jsonText) as AnalysisResult;

    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
    const sources = groundingChunks
        .map(chunk => chunk.web)
        .filter((web): web is { uri: string; title: string } => !!web && !!web.uri && !!web.title)
        .filter((web, index, self) => index === self.findIndex(w => w.uri === web.uri)); // a filter for unique URIs

    return { analysis, sources };
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to get analysis from AI: ${error.message}`);
    }
    throw new Error("An unknown error occurred while communicating with the AI.");
  }
};