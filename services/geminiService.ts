
import { GoogleGenAI } from "@google/genai";
import { SprintData } from "../types";

export const getCoachFeedback = async (data: SprintData): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const summary = Object.values(data.days)
      .filter(day => day.weight > 0 || day.proteinGoalMet || day.workout.type)
      .map(day => {
        return `Date: ${day.date}, Weight: ${day.weight}kg, Protein Goal Met: ${day.proteinGoalMet}, Workout: ${day.workout.type || 'Rest'}`;
      }).join('\n');

    const prompt = `
      You are an elite fitness coach for the "80KG Foundation" 10-day holiday sprint. 
      The goal is to maintain discipline during the holidays (Dec 24 - Jan 2), 
      specifically targeting a daily 150g protein goal and completing 
      alternating workouts (Legs/Back and Push/Shoulders).

      Here is the user's progress so far:
      ${summary || "No data logged yet."}

      Provide a short, punchy, and motivating feedback (max 100 words). 
      If they are missing protein goals, be firm but encouraging. 
      If they are crushing it, fuel their fire. 
      Reference specific patterns if you see them.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        temperature: 0.8,
        topP: 0.95,
      }
    });

    return response.text || "Keep pushing! The foundation is everything.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error connecting to Coach AI. Stay disciplined anyway!";
  }
};
