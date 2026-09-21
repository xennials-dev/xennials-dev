import { AIModelRouter } from '../services/aiModelRouter.js';

export default async function handler(req, res) {
    // Enable CORS
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Content-Type', 'application/json');

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    if (req.method === 'GET') {
        const router = new AIModelRouter();
        return res.status(200).json({
            status: 'online',
            platform: 'Vercel Serverless Functions',
            service: 'Xennials AI Free Tier Model Router',
            providers: router.providers.map(p => ({
                id: p.id,
                name: p.name,
                model: p.model,
                tier: p.tier,
                isFree: p.isFree,
                status: p.status
            }))
        });
    }

    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
        const prompt = body.prompt || body.messages || 'Hello';
        const simulateGoogle429 = body.simulateGoogle429 || false;
        const temperature = body.temperature ?? 0.7;

        const router = new AIModelRouter({
            geminiApiKey: process.env.GEMINI_API_KEY || body.geminiApiKey,
            groqApiKey: process.env.GROQ_API_KEY || body.groqApiKey,
            openRouterApiKey: process.env.OPENROUTER_API_KEY || body.openRouterApiKey
        });

        const response = await router.complete(prompt, {
            simulateGoogle429,
            temperature
        });

        return res.status(200).json(response);
    } catch (err) {
        return res.status(500).json({
            success: false,
            error: err.message
        });
    }
}
