import Groq from "groq-sdk";

export default async function handler(req, res) {
  // Autoriser seulement les requêtes POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const groq = new Groq({ 
      apiKey: process.env.GROQ_API_KEY  // ⚠️ Variable d'environnement coté serveur
    });
    
    const response = await groq.chat.completions.create(req.body);
    res.status(200).json(response);
  } catch (error) {
    console.error('Proxy error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}