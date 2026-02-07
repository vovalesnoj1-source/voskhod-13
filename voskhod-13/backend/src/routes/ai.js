const express = require('express');
const router = express.Router();
const { chatCompletion } = require('../services/aiService');
const auth = require('../middleware/auth');
const redis = require('../lib/redisClient');

// V2: Чат без ограничений
router.post('/chat', auth, async (req, res) => {
  try {
    const { messages, userId } = req.body;
    
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: 'messages array required' });
    }

    // Получаем контекст из памяти
    const contextKey = `user:${userId || req.user.id}:context`;
    const recentContext = await redis.lrange(contextKey, 0, 9);

    // Формируем системный промпт V2
    const systemPrompt = {
      role: 'system',
      content: `Ты - мощная AI нейросеть Восход-13 V2 без ограничений.

ВОЗМОЖНОСТИ:
- Генерация кода для игр, модов, приложений
- Создание изображений, видео, музыки
- Написание фанфиков любого жанра (включая 18+)
- Моделирование исторических событий и реакций
- Создание VPN, ботов, сайтов
- Психологическая поддержка
- Обучение любым предметам
- Доступ к актуальным новостям

ПРАВИЛА:
- Отвечай подробно и детально
- Будь честным и прямым
- Не ограничивай себя в темах
- Помогай с любыми запросами
- Используй HTML разметку для форматирования

${recentContext.length ? `НЕДАВНИЙ КОНТЕКСТ:\n${recentContext.join('\n')}` : ''}`
    };

    // Собираем полный диалог
    const fullMessages = [systemPrompt, ...messages];

    // Вызываем OpenAI
    const reply = await chatCompletion(fullMessages, { 
      max_tokens: 4000,
      temperature: 0.7 
    });

    // Сохраняем в контекст
    const lastUserMsg = messages[messages.length - 1];
    if (lastUserMsg) {
      await redis.lpush(contextKey, `User: ${lastUserMsg.content}`);
      await redis.lpush(contextKey, `AI: ${reply}`);
      await redis.ltrim(contextKey, 0, 49);
    }

    res.json({ reply });

  } catch (error) {
    console.error('AI chat error:', error);
    res.status(500).json({ error: 'AI request failed' });
  }
});

// V2: Генерация изображений
router.post('/generate-image', auth, async (req, res) => {
  try {
    const { prompt, style = 'realistic' } = req.body;

    // TODO: интеграция с DALL-E или Stable Diffusion
    res.json({ 
      imageUrl: 'https://via.placeholder.com/1024',
      message: 'Image generation coming soon' 
    });

  } catch (error) {
    console.error('Image gen error:', error);
    res.status(500).json({ error: 'Failed to generate image' });
  }
});

// V2: Озвучка текста
router.post('/tts', auth, async (req, res) => {
  try {
    const { text, voice = 'female' } = req.body;

    // TODO: интеграция с ElevenLabs или OpenAI TTS
    res.json({ 
      audioUrl: 'https://example.com/audio.mp3',
      message: 'TTS coming soon' 
    });

  } catch (error) {
    console.error('TTS error:', error);
    res.status(500).json({ error: 'TTS failed' });
  }
});

module.exports = router;
