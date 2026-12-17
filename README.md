# WhatsApp Personal Assistant Chatbot

A modern AI-powered WhatsApp personal assistant with a beautiful web frontend. Chat naturally with AI and send messages directly to any WhatsApp number — no Twilio API required!

## ✨ Features

- **🤖 Natural AI Chat** - Powered by Claude (Anthropic) for human-like conversations
- **📱 Direct WhatsApp Integration** - Send messages to any phone number via `wa.me` links (no Twilio needed)
- **💬 Beautiful Web Interface** - Modern, responsive chat UI with dark/light mode support
- **🧠 Conversation Memory** - Remembers context within each session
- **⚡ Real-time Responses** - Streaming-like experience with typing indicators
- **📋 Quick Actions** - Copy responses, clear chat, start new conversations
- **🎯 Suggested Prompts** - One-click conversation starters

## 🚀 Quick Start

### 1. Prerequisites
- **Node.js** v18+ installed
- **Anthropic API key** (get one at [console.anthropic.com](https://console.anthropic.com))

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment
Copy `.env.example` to `.env` and add your API key:
```bash
copy .env.example .env
```

Edit `.env` and add:
```env
CLAUDE_API_KEY=your_actual_api_key_here
PORT=3000
```

### 4. Run the Bot
```bash
npm start
```

### 5. Open in Browser
Navigate to **http://localhost:3000**

## 📁 Project Structure
```
whatsapp-chatbot/
├── index.js              # Express server with API endpoints
├── package.json          # Dependencies
├── .env                  # Your credentials (create from .env.example)
├── .env.example          # Template
├── public/
│   └── index.html        # Frontend web interface
└── README.md             # This file
```

## 🔧 How It Works

### Chat API (`/api/chat`)
- Receives messages from the frontend
- Maintains conversation history per session
- Calls Claude API for intelligent responses
- Falls back to keyword responses if API fails

### WhatsApp Send API (`/api/send-whatsapp`)
- Takes a phone number and message
- Generates a `wa.me` deep link
- Opens directly in WhatsApp Web or mobile app
- **No Twilio account needed!**

### Frontend (`public/index.html`)
- Single-page application with vanilla JS
- Responsive design (mobile-friendly)
- Dark/light mode auto-detection
- Accessible (ARIA labels, keyboard navigation)

## 💡 Usage

1. **Chat with AI** - Type messages in the main chat panel
2. **Send to WhatsApp** - Fill in a phone number (with country code) and message in the side panel
3. **Click "Open in WhatsApp"** - Opens `wa.me` link in new tab
4. **Quick Actions** - Copy last response, clear chat, or start new conversation

## 🎨 Customization

### Add Real Claude API
Already integrated! Just add your `CLAUDE_API_KEY` to `.env`.

The system prompt in `index.js`:
```javascript
context: 'You are a helpful personal assistant. Keep responses concise, friendly, and conversational. Use natural human language.'
```

### Modify AI Personality
Edit the `context` in `getConversation()` function in `index.js`.

### Add Features
- **Reminders**: Store in memory/database with timestamps
- **Notes**: Save user notes per session
- **Weather**: Integrate OpenWeatherMap API
- **Calendar**: Connect Google Calendar API

## 🛠️ Troubleshooting

| Issue | Solution |
|-------|----------|
| "Cannot connect to server" | Check server is running (`npm start`) |
| "Invalid API key" | Verify `CLAUDE_API_KEY` in `.env` |
| "Cannot find module" | Run `npm install` |
| WhatsApp doesn't open | Check phone number format (+country code) |

## 📱 Phone Number Format

Always include country code:
- **US/Canada**: `+15551234567`
- **UK**: `+447911123456`
- **India**: `+919876543210`
- **Germany**: `+4915123456789`

## 🔒 Privacy & Security

- **No message storage** - Conversations only in memory (cleared on restart)
- **No third-party APIs** for WhatsApp - Uses official `wa.me` links
- **API key** - Stored only in your local `.env` file
- **HTTPS required** for production deployment

## 🚀 Deployment

### Render / Railway / Fly.io
1. Push to GitHub
2. Connect repository
3. Add `CLAUDE_API_KEY` as environment variable
4. Deploy!

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

## 📚 Next Steps

1. **Persist conversations** - Add SQLite/PostgreSQL for permanent history
2. **User authentication** - Add login for multi-user support
3. **Message templates** - Pre-defined WhatsApp message templates
4. **Scheduled messages** - Send at specific times
5. **Group support** - WhatsApp group links

## 💡 Tips

- Use `npm run dev` for auto-reload during development
- The free Claude tier has generous limits for testing
- `wa.me` links work on desktop (WhatsApp Web) and mobile
- Conversation memory resets on server restart (add DB for persistence)

---

Built with ❤️ using **Node.js**, **Express**, **Claude AI**, and vanilla **HTML/CSS/JS**