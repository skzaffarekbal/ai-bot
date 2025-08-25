<div align="center">

# 🤖 AI Chatbot - Multi-Provider Support

*A modern React chatbot application supporting multiple AI providers*

[![React](https://img.shields.io/badge/React-18-blue?logo=react)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite)](https://vitejs.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-20+-green?logo=node.js)](https://nodejs.org/)

</div>

---

## ✨ Features

| Feature | Description |
|---------|-------------|
| 🤖 **Multi-AI Support** | Seamlessly switch between Gemini, OpenAI, and Grok |
| 💬 **Real-time Chat** | Instant responses with smooth animations |
| 🎨 **Modern UI** | Beautiful interface with Material Design icons |
| 📱 **Responsive** | Works perfectly on desktop and mobile |
| ⚡ **Fast Development** | Built with React + Vite for lightning-fast builds |

---

## 🚀 Quick Start

### Prerequisites

> **Node.js 20+** is required. [Download here](https://nodejs.org/)

### Option 1: Automated Setup (Recommended)

```bash
# Make setup script executable and run
chmod +x setup.sh
./setup.sh
```

### Option 2: Manual Setup

```bash
# 1. Check Node.js version
node --version  # Should be 20+

# 2. Install dependencies
npm install

# 3. Create environment file
cp .env.example .env
```

---

## 🔧 Environment Configuration

Create a `.env` file in the root directory:

```env
# 🔮 Google Gemini API
VITE_GEMINI_API=https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent
VITE_GEMINI_API_KEY=your_gemini_api_key_here

# 🧠 OpenAI API
VITE_OPENAI_API_KEY=your_openai_api_key_here

# 🚀 Grok (X.AI) API
VITE_GROK_API_KEY=your_grok_api_key_here
```

### 🔑 Get Your API Keys

| Provider | Get API Key | Documentation |
|----------|-------------|---------------|
| **Gemini** | [Google AI Studio](https://makersuite.google.com/app/apikey) | [Docs](https://ai.google.dev/) |
| **OpenAI** | [OpenAI Platform](https://platform.openai.com/api-keys) | [Docs](https://platform.openai.com/docs) |
| **Grok** | [X.AI Console](https://console.x.ai/) | [Docs](https://docs.x.ai/) |

---

## 🏃♂️ Running the Project

### Development Mode
```bash
npm run dev
```
🌐 **Local:** `http://localhost:5173`

### Production Build
```bash
npm run build      # Build for production
npm run preview    # Preview production build
```

---

## 🎯 Usage

1. **Launch** the application
2. **Click** the chat button (bottom-right corner)
3. **Select** your preferred AI provider from dropdown
4. **Start** chatting! 💬

---

## 🛠️ Tech Stack

<div align="center">

| Frontend | Build Tool | Styling | Icons |
|----------|------------|---------|-------|
| ![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white) | ![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white) | ![CSS3](https://img.shields.io/badge/CSS3-Custom-1572B6?logo=css3&logoColor=white) | ![Material](https://img.shields.io/badge/Material-Icons-757575?logo=material-design&logoColor=white) |

</div>

---

## 🤖 AI Providers

<table align="center">
<tr>
<td align="center">
<strong>🔮 Gemini</strong>
<br><em>Google's AI</em>
<br>Advanced reasoning
</td>
<td align="center">
<strong>🧠 OpenAI</strong>
<br><em>GPT Models</em>
<br>Natural conversations
</td>
<td align="center">
<strong>🚀 Grok</strong>
<br><em>X.AI Platform</em>
<br>Real-time insights
</td>
</tr>
</table>

---

## 📁 Project Structure

```
ai-bot/
├── 📁 public/
├── 📁 src/
│   ├── 📁 components/
│   │   ├── ChatbotIcon.jsx
│   │   ├── ChatForm.jsx
│   │   └── ChatMessage.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env
├── setup.sh
└── README.md
```

---

<div align="center">

## 🌟 Show Your Support

Give a ⭐️ if this project helped you!

**Made with ❤️ and React**

</div>