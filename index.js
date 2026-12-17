const express = require('express');
const dotenv = require('dotenv');
const { Anthropic } = require('@anthropic-ai/sdk');

dotenv.config();

const app = express();
app.use(express.json());
app.use(express.static('public'));

const anthropic = new Anthropic({
  apiKey: process.env.CLAUDE_API_KEY,
});

const conversations = new Map();

function getConversation(sessionId) {
  if (!conversations.has(sessionId)) {
    conversations.set(sessionId, {
      messages: [],
      context: 'You are a helpful personal assistant. Keep responses concise, friendly, and conversational. Use natural human language.',
    });
  }
  return conversations.get(sessionId);
}

function buildClaudeMessages(conv) {
  const formatted = [{ role: 'system', content: conv.context }];
  conv.messages.forEach(msg => {
    formatted.push({ role: msg.role, content: msg.content });
  });
  return formatted;
}

app.post('/api/chat', async (req, res) => {
  try {
    const { message, sessionId = 'default' } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const conv = getConversation(sessionId);
    conv.messages.push({ role: 'user', content: message.trim() });

    const claudeMessages = buildClaudeMessages(conv);

    let aiResponse;

    try {
      const response = await anthropic.messages.create({
        model: 'claude-3-5-haiku-20241022',
        max_tokens: 1000,
        system: conv.context,
        messages: claudeMessages.filter(m => m.role !== 'system'),
      });
      aiResponse = response.content[0].text;
    } catch (apiError) {
      console.error('Claude API error:', apiError.message);
      // Friendly fallback responses
      const lowerMsg = message.toLowerCase();
      if (lowerMsg.includes('hello') || lowerMsg.includes('hi') || lowerMsg.includes('hey')) {
        aiResponse = 'Hey there! 👋 How can I help you today?';
      } else if (lowerMsg.includes('how are you')) {
        aiResponse = "I'm doing great, thanks for asking! How are you doing?";
      } else if (lowerMsg.includes('time')) {
        aiResponse = `Current time: ${new Date().toLocaleTimeString()}`;
      } else if (lowerMsg.includes('weather')) {
        aiResponse = "I don't have access to real-time weather, but you can check your favorite weather app! 🌤️";
      } else if (lowerMsg.includes('remind') || lowerMsg.includes('reminder')) {
        aiResponse = 'I can help with reminders! Just tell me what to remind you about and when. ⏰';
      } else if (lowerMsg.includes('bye') || lowerMsg.includes('goodbye')) {
        aiResponse = 'Goodbye! Take care! 👋';
      } else if (lowerMsg.includes('thanks') || lowerMsg.includes('thank you')) {
        aiResponse = "You're welcome! 😊 Let me know if you need anything else.";
      } else {
        aiResponse = `Thanks for your message! I'm your personal assistant. I can help with questions, set reminders, or just chat. What's on your mind? 💭`;
      }
    }

    conv.messages.push({ role: 'assistant', content: aiResponse });

    // Keep last 20 messages for context
    if (conv.messages.length > 20) {
      conv.messages = conv.messages.slice(-20);
    }

    res.json({ response: aiResponse });
  } catch (error) {
    console.error('Error handling chat:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.post('/api/send-whatsapp', (req, res) => {
  try {
    const { phoneNumber, message } = req.body;

    if (!phoneNumber || !message) {
      return res.status(400).json({ error: 'Phone number and message are required' });
    }

    // Clean phone number - remove spaces, dashes, parentheses, plus sign
    const cleanNumber = phoneNumber.replace(/[\s\-\(\)\+]/g, '');

    // Validate phone number (basic validation)
    if (!/^\d{10,15}$/.test(cleanNumber)) {
      return res.status(400).json({ error: 'Invalid phone number format. Please include country code.' });
    }

    // Generate WhatsApp web link
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${cleanNumber}?text=${encodedMessage}`;

    res.json({
      success: true,
      whatsappUrl,
      message: 'WhatsApp link generated successfully'
    });
  } catch (error) {
    console.error('Error generating WhatsApp link:', error);
    res.status(500).json({ error: 'Failed to generate WhatsApp link' });
  }
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'WhatsApp Chatbot is running! 🤖' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🤖 WhatsApp chatbot running on port ${PORT}`);
  console.log(`🌐 Frontend: http://localhost:${PORT}`);
  console.log(`📡 API: http://localhost:${PORT}/api/chat`);
});

module.exports = app;