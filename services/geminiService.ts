
import { GoogleGenAI, Modality } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export async function generateSketch(base64Image: string, mimeType: string, prompt: string): Promise<string> {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: {
                parts: [
                    {
                        inlineData: {
                            data: base64Image,
                            mimeType: mimeType,
                        },
                    },
                    {
                        text: prompt,
                    },
                ],
            },
            config: {
                responseModalities: [Modality.IMAGE],
            },
        });

        const firstCandidate = response.candidates?.[0];
        if (!firstCandidate) {
            throw new Error("No candidates returned from the API.");
        }

        const imagePart = firstCandidate.content.parts.find(part => part.inlineData);
        if (imagePart && imagePart.inlineData) {
            const base64ImageData = imagePart.inlineData.data;
            const imageMimeType = imagePart.inlineData.mimeType;
            return `data:${imageMimeType};base64,${base64ImageData}`;
        } else {
            throw new Error("API response did not contain image data.");
        }
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to generate sketch from Gemini API.");
    }
}
