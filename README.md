# 🤖 Chat IA avec Groq API

Application de chat utilisant l'API Groq avec Llama 3 pour des réponses ultra-rapides.

## ✨ Fonctionnalités

- 💬 Interface de chat moderne avec Tailwind CSS
- ⚡ Réponses ultra-rapides grâce à la technologie LPU de Groq
- 🎯 Sélection de modèles (8B, 70B, 405B)
- 🔒 Backend proxy sécurisé pour protéger la clé API
- 📝 Support du Markdown dans les réponses

## 🛠️ Technologies utilisées

- **Frontend** : React.js, Vite, Tailwind CSS
- **Backend** : Express.js, Groq SDK
- **Langage** : JavaScript (ES Modules)

## 🚀 Installation

### Prérequis
- Node.js (v18 ou plus)
- Une clé API Groq (gratuite sur [console.groq.com](https://console.groq.com))

### Backend

```bash
cd backend
npm install
cp .env.example .env  # Ajoutez votre clé API
npm run dev