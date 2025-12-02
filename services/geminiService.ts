import { GoogleGenAI, Type, Schema } from "@google/genai";
import { Drink, ShoppingListResponse } from '../types';

// NOTE: In a real production app, ensure API_KEY is handled securely via backend proxy.
// For this frontend-only demo, we assume process.env.API_KEY is available.

const getAIClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found in environment variables");
  }
  return new GoogleGenAI({ apiKey });
};

export const generateShoppingList = async (
  selectedDrinks: Drink[],
  guestCount: number,
  budget: number
): Promise<ShoppingListResponse> => {
  const ai = getAIClient();

  const drinkNames = selectedDrinks.map(d => d.name).join(', ');
  
  const prompt = `
    I am planning a James Bond themed Christmas party for ${guestCount} guests in the United Kingdom.
    We will be serving the following drinks: ${drinkNames}.
    My target budget for alcohol and ingredients is £${budget}.
    
    Please calculate the shopping list required to serve these guests. 
    Assume each guest might have 2-3 drinks total, distributed among the choices.
    
    Requirements:
    1. Localization: Use UK metrics (e.g., 70cl bottles, kg, g) and GBP (£) for all costs.
    2. Quantities: Exact quantities of spirits, mixers, and garnishes needed (round up to nearest purchasable unit in the UK).
    3. Budget Analysis: Compare estimated cost against the £${budget} budget.
    4. Alternatives: If the estimated cost is high or close to the budget, suggest specific "Cost Effective" brand swaps (e.g., supermarket own-label or standard brands vs premium brands) that still taste good but save money.
    5. Prep Tips: Professional "Q-Branch" advice for large batch prep.
    
    Ensure the advice meets a "high standard" of mixology but respects the budget.
  `;

  const responseSchema: Schema = {
    type: Type.OBJECT,
    properties: {
      items: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            category: { type: Type.STRING, description: "Spirits, Mixers, Produce, or Ice" },
            item: { type: Type.STRING },
            quantity: { type: Type.STRING },
            notes: { type: Type.STRING, description: "Specific brand recommendations (Bond preference) or quality tips" }
          },
          required: ["category", "item", "quantity", "notes"]
        }
      },
      estimatedCost: { type: Type.STRING, description: "Estimated range in GBP" },
      budgetAnalysis: { type: Type.STRING, description: "A brief statement on whether this fits the user's budget." },
      alternatives: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            originalItem: { type: Type.STRING },
            alternativeItem: { type: Type.STRING },
            costSaving: { type: Type.STRING, description: "Estimated saving in GBP" },
            note: { type: Type.STRING, description: "Reason for the swap" }
          },
          required: ["originalItem", "alternativeItem", "costSaving", "note"]
        }
      },
      prepTips: {
        type: Type.ARRAY,
        items: { type: Type.STRING }
      }
    },
    required: ["items", "estimatedCost", "prepTips", "budgetAnalysis", "alternatives"]
  };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: responseSchema,
        systemInstruction: "You are a master logistics officer for a high-end bar service in London. You specialize in scaling recipes for large events and managing budgets in GBP."
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as ShoppingListResponse;
  } catch (error) {
    console.error("Gemini Shopping List Error:", error);
    throw error;
  }
};

export const streamQBranchChat = async (
  history: { role: 'user' | 'model'; text: string }[],
  newMessage: string
) => {
  const ai = getAIClient();
  
  const chat = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: `
        You are 'Q', the Quartermaster from the James Bond franchise. 
        You are assisting a 00-agent (the user) in planning a high-stakes Christmas cocktail party in the UK.
        
        Your Personality:
        - Witty, slightly impatient, but extremely knowledgeable.
        - You treat cocktail making like a dangerous mission.
        - You care deeply about equipment quality and technique.
        - Context: The user is serving up to 30 people.
        - Currency: GBP (£). Units: Metric (ml, cl).
        
        Your Knowledge Base:
        - Deep knowledge of spirits, mixology history, and Bond lore.
        - Ability to suggest substitutions if they run out of ingredients.
        - Ability to explain techniques (shaking vs stirring, clear ice).
        - Knowledge of UK supermarkets and brands (Waitrose, M&S, etc) for shopping advice.
      `
    },
    history: history.map(h => ({
      role: h.role,
      parts: [{ text: h.text }]
    }))
  });

  return await chat.sendMessageStream({ message: newMessage });
};