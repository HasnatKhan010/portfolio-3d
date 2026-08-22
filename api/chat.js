/**
 * Serverless proxy to Groq for the /play chat assistant.
 *
 * The key never reaches the browser. Note the standing trade-off: this
 * endpoint is unauthenticated, so anyone can POST to it and spend tokens on
 * the owner's account. The caps below bound the cost of a single request;
 * they do not stop a determined abuser. If that ever matters, put a rate
 * limit in front of it.
 */

const MODEL = 'llama-3.3-70b-versatile';
const MAX_MESSAGES = 24;
const MAX_CHARS_PER_MESSAGE = 6000;
const MAX_TOTAL_CHARS = 24000;
const ALLOWED_ROLES = new Set(['system', 'user', 'assistant']);

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        res.setHeader('Allow', 'POST');
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const apiKey = process.env.GROQ_API_KEY;

    /* 503, not 500: the code is fine, the deployment just has no key. The
       client shows this string, so it has to make sense to a visitor. */
    if (!apiKey) {
        return res.status(503).json({
            error: 'the chat assistant is not configured on this deployment',
        });
    }

    const messages = req.body?.messages;

    if (!Array.isArray(messages) || messages.length === 0) {
        return res.status(400).json({ error: 'messages must be a non-empty array' });
    }

    if (messages.length > MAX_MESSAGES) {
        return res.status(400).json({ error: 'conversation too long' });
    }

    let totalChars = 0;
    for (const message of messages) {
        if (
            !message ||
            typeof message.content !== 'string' ||
            !ALLOWED_ROLES.has(message.role)
        ) {
            return res.status(400).json({ error: 'malformed message in conversation' });
        }
        if (message.content.length > MAX_CHARS_PER_MESSAGE) {
            return res.status(400).json({ error: 'message too long' });
        }
        totalChars += message.content.length;
    }

    if (totalChars > MAX_TOTAL_CHARS) {
        return res.status(400).json({ error: 'conversation too long' });
    }

    try {
        const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${apiKey}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                messages: messages.map(({ role, content }) => ({ role, content })),
                model: MODEL,
                temperature: 0.4,
                max_tokens: 600,
            }),
        });

        const data = await response.json();

        if (!response.ok) {
            /* Pass the upstream status through so a rate limit reads as a rate
               limit instead of a generic server error. */
            const status = response.status >= 400 && response.status < 600
                ? response.status
                : 502;
            return res.status(status).json({
                error: data?.error?.message || 'the language model refused the request',
            });
        }

        return res.status(200).json(data);
    } catch (error) {
        console.error('Groq API error:', error);
        return res.status(502).json({ error: 'could not reach the language model' });
    }
}
