let aiClient;

async function getAIClient() {
    if (!process.env.GEMINI_API_KEY) {
        throw new Error('Gemini API key is missing from .env');
    }

    if (!aiClient) {
        const { GoogleGenAI } = await import('@google/genai');

        aiClient = new GoogleGenAI({
            apiKey: process.env.GEMINI_API_KEY
        });
    }

    return aiClient;
}

const generateAIResponse = async (message, conversationHistory = []) => {
    try {
        const ai = await getAIClient();

        const history = conversationHistory.map((item) => ({
            role: item.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: item.content }]
        }));

        const response = await ai.models.generateContent({
            model: 'gemini-3.5-flash-lite',
            contents: [
                ...history,
                {
                    role: 'user',
                    parts: [{ text: message }]
                }
            ]
        });

        return response.text;

    } catch (error) {
        console.error('Gemini API Error:', error.message);
        throw new Error('Unable to generate AI response');
    }
};

module.exports = { generateAIResponse };