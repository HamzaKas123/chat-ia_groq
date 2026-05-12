// src/services/groqService.js (VERSION MODIFIÉE AVEC BACKEND EXPRESS)

// Modèles Groq disponibles (inchangé)
export const GROQ_MODELS = {
  FAST: "llama-3.1-8b-instant",      // Ultra rapide
  BALANCED: "llama-3.1-70b-versatile", // Bon équilibre qualité/vitesse
  POWERFUL: "llama-3.1-405b-reasoning" // Le plus performant
};

// Version PRODUCTION - Appelle votre backend Express
export const getAIResponse = async (messages, model = GROQ_MODELS.BALANCED) => {
  try {
    // Appeler votre serveur Express au lieu de Groq directement
    const response = await fetch('http://localhost:3001/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messages: messages,
        model: model,
        temperature: 0.7,
        max_tokens: 1024,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Erreur serveur');
    }

    const data = await response.json();
    
    // Extraire le contenu de la réponse (même structure que l'API Groq)
    return data.choices[0]?.message?.content || "Désolé, je n'ai pas pu générer de réponse.";
    
  } catch (error) {
    console.error("Erreur lors de l'appel au proxy:", error);
    throw new Error("Erreur lors de la communication avec l'IA");
  }
};

// Optionnel : Version avec gestion d'erreur plus détaillée
export const getAIResponseWithDetails = async (messages, model = GROQ_MODELS.BALANCED) => {
  try {
    const response = await fetch('http://localhost:3001/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messages: messages,
        model: model,
        temperature: 0.7,
        max_tokens: 1024,
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    return await response.json();
    
  } catch (error) {
    console.error("Erreur proxy:", error);
    throw error;
  }
};