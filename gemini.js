import { GoogleGenAI } from '@google/genai';
import dotenv from "dotenv";
dotenv.config();

const genAI = new GoogleGenAI({apiKey:process.env.API_KEY});

export default async function askGemini(prompt) {
  const response = await genAI.models.generateContent({
    model: "gemini-2.0-flash",
    contents: `${prompt}+provide the answer under 3000 character and don't provide any info about 3000 character limit and try providing it in paragpraph form or else bullet points where ever neccessary`,
  });
  return response.text;
}