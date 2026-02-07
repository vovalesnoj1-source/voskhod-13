import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import toast from 'react-hot-toast';

export default function AIChat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = { role: 'user', content: input };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      const token = localStorage.getItem('token');
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND}/api/ai/chat`,
        { 
          messages: newMessages,
          userId: 'demo-user' 
        },
        { headers: { Authorization: `Bearer ${token}` }}
      );

      setMessages([...newMessages, { 
        role: 'assistant', 
        content: res.data.reply 
      }]);
    } catch (error) {
      toast.error('Ошибка AI');
      setMessages(newMessages);
    } finally {
      setLoading(false);
    }
  };

  const regenerate = async (index) => {
    const msgsBefore = messages.slice(0, index);
    setMessages(msgsBefore);
    setLoading(true);

    try {
      const token = localStorage.getItem('token');
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND}/api/ai/chat`,
        { messages: msgsBefore, userId: 'demo-user' },
        { headers: { Authorization: `Bearer ${token}` }}
      );

      setMessages([...msgsBefore, { 
        role: 'assistant', 
        content: res.data.reply 
      }]);
    } catch (error) {
      toast.error('Ошибка регенерации');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="border-b-2 border-red-600 p-4">
        <div className="container mx-auto flex items-center justify-between">
          <h1 className="text-3xl font-bold gold-text">
            🤖 Нейросеть V2
          </h1>
          <span className="text-sm text-gray-400">
            Без ограничений
          </span>
        </div>
      </header>

      {/* Chat */}
      <div className="container mx-auto p-4 max-w-4xl">
        {/* Messages */}
        <div className="h-[calc(100vh-250px)] overflow-y-auto mb-4 space-y-4">
          {messages.length === 0 && (
            <div className="text-center text-gray-500 mt-20">
              <div className="text-6xl mb-4">🤖</div>
              <p>Начните диалог с самой мощной нейросетью</p>
              <div className="mt-4 text-sm space-y-1">
                <p>✨ Генерация кода, изображений, видео</p>
                <p>📝 Фанфики любого жанра</p>
                <p>🎮 Создание модов и игр</p>
                <p>🧠 Психологическая поддержка</p>
              </div>
            </div>
          )}

          {messages.map((msg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[80%] rounded-2xl p-4 ${
                msg.role === 'user' 
                  ? 'bg-red-600 text-white' 
                  : 'bg-gray-800 border border-gray-700'
              }`}>
                <div dangerouslySetInnerHTML={{ __html: msg.content }} />

                {/* Кнопки для AI сообщений */}
                {msg.role === 'assistant' && (
                  <div className="mt-3 pt-3 border-t border-gray-700 flex gap-2 text-sm">
                    <button 
                      onClick={() => regenerate(idx)}
                      className="text-blue-400 hover:text-blue-300"
                    >
                      🔄 Пересоздать
                    </button>
                    <button className="text-green-400 hover:text-green-300">
                      🔊 Озвучить
                    </button>
                    <button className="text-red-400 hover:text-red-300">
                      🗑️ Удалить
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="bg-gray-800 rounded-2xl p-4">
                <div className="flex gap-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-bounce delay-100"></div>
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-bounce delay-200"></div>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="flex gap-2">
          <button className="btn-primary">
            📎
          </button>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && sendMessage()}
            placeholder="Напишите сообщение..."
            className="input-field flex-1"
          />
          <button className="btn-primary">
            🎤
          </button>
          <button 
            onClick={sendMessage}
            disabled={loading}
            className="btn-gold"
          >
            Отправить
          </button>
        </div>
      </div>
    </div>
  );
}
