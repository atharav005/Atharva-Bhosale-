import { GoogleGenerativeAI } from '@google/generative-ai';
import { GEMINI_CONFIG } from '../config/gemini';
import { StravaActivity } from './strava';
import { formatDistance, formatSpeed, formatElevation } from './formatters';

const genAI = new GoogleGenerativeAI(GEMINI_CONFIG.API_KEY);

export interface ChatMessage {
    type: 'user' | 'ai';
    content: string;
    time: string;
}

export const generateResponse = async (
    userMessage: string,
    activities: StravaActivity[]
): Promise<string> => {

    // Prepare simplified context (Last 5 activities to be very strictly safe on tokens)
    const contextData = activities.slice(0, 5).map(a => ({
        date: new Date(a.start_date).toLocaleDateString(),
        type: a.type,
        dist: formatDistance(a.distance),
        speed: formatSpeed(a.average_speed),
        elev: formatElevation(a.total_elevation_gain),
    }));

    const prompt = `You are an expert running/cycling coach.
  
Context (Last 5 Activities):
${JSON.stringify(contextData)}

User Question: ${userMessage}

Keep response under 3 sentences unless asked for details.`;

    try {
        const model = genAI.getGenerativeModel({ model: GEMINI_CONFIG.MODEL_NAME });
        const result = await model.generateContent(prompt);
        const response = await result.response;
        return response.text();
    } catch (error) {
        const geminiError = error as { message?: string; status?: number };
        console.error('Gemini API Error:', geminiError);

        if ((geminiError as any).message?.includes('429') || (geminiError as any).status === 429) {
            throw new Error('Rate limit exceeded. Please wait 30 seconds.');
        }

        if (error.message?.includes('404')) {
            throw new Error(`Model ${GEMINI_CONFIG.MODEL_NAME} not found. Check API key permissions.`);
        }

        throw error;
    }
};
