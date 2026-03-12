import { GoogleGenAI } from "@google/genai";
import { Expense } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateFinancialAdvice = async (expenses: Expense[], budgetLimit: number): Promise<string> => {
  if (expenses.length === 0) return "Add some expenses to get AI insights.";

  const expenseSummary = expenses.map(e => 
    `- ${e.date.split('T')[0]}: ${e.amount} on ${e.category} (${e.description})`
  ).join('\n');

  const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);

  const prompt = `
    You are a financial advisor. Analyze the following expense data:
    
    Total Budget: ${budgetLimit}
    Total Spent: ${totalSpent}
    
    Expense History:
    ${expenseSummary}

    Please provide:
    1. A brief analysis of spending habits.
    2. Specific categories where the user is overspending.
    3. 3 actionable tips to save money based on these specific entries.
    
    Keep the tone encouraging but professional. Format with clear headers or bullet points.
    Do not use markdown bolding too heavily.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "Could not generate insights at this time.";
  } catch (error) {
    console.error("Error generating AI insights:", error);
    return "Unable to connect to AI service. Please check your API key configuration.";
  }
};
