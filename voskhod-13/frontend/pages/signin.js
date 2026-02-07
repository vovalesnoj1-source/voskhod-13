import { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/router';
import axios from 'axios';
import toast from 'react-hot-toast';

export default function SignIn() {
  const router = useRouter();
  const [step, setStep] = useState('method'); // method, email, code
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [isHuman, setIsHuman] = useState(false);
  const [timer, setTimer] = useState(60);

  const sendCode = async () => {
    if (!email || !isHuman) {
      toast.error('Заполните все поля и подтвердите что вы человек');
      return;
    }

    try {
      await axios.post(`${process.env.NEXT_PUBLIC_BACKEND}/api/email/send-code`, { email });
      toast.success('Код отправлен на почту!');
      setStep('code');
      
      // Таймер
      let time = 60;
      const interval = setInterval(() => {
        time--;
        setTimer(time);
        if (time <= 0) clearInterval(interval);
      }, 1000);
    } catch (error) {
      toast.error('Ошибка отправки кода');
    }
  };

  const verifyCode = async () => {
    if (code.length !== 6) {
      toast.error('Код должен состоять из 6 цифр');
      return;
    }

    try {
      const res = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND}/api/email/verify-code`, { 
        email, 
        code 
      });
      
      localStorage.setItem('token', res.data.token);
      toast.success('Вход выполнен!');
      router.push('/');
    } catch (error) {
      toast.error('Неверный код');
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-gray-900 border-2 border-red-600 rounded-2xl p-8 w-full max-w-md"
      >
        {/* Заголовок */}
        <h2 className="text-3xl font-bold text-center mb-8 logo-text">
          Вход / Регистрация
        </h2>

        {/* Выбор метода */}
        {step === 'method' && (
          <div className="space-y-4">
            <button className="btn-primary w-full">
              <img src="/google.svg" className="inline mr-2" alt="" />
              Войти через Google
            </button>
            <button className="btn-primary w-full">
              <img src="/microsoft.svg" className="inline mr-2" alt="" />
              Войти через Microsoft
            </button>
            <button className="btn-primary w-full">
              <img src="/yandex.svg" className="inline mr-2" alt="" />
              Войти через Яндекс
            </button>
            
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-700"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-gray-900 text-gray-400">или</span>
              </div>
            </div>

            <button 
              onClick={() => setStep('email')}
              className="btn-primary w-full bg-blue-600 hover:bg-blue-700"
            >
              📧 Войти через Email
            </button>
          </div>
        )}

        {/* Ввод email */}
        {step === 'email' && (
          <div className="space-y-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Введите email"
              className="input-field"
            />

            {/* Капча */}
            <div className="flex items-center gap-3 p-4 bg-gray-800 rounded-lg">
              <input
                type="checkbox"
                checked={isHuman}
                onChange={(e) => setIsHuman(e.target.checked)}
                className="w-5 h-5"
              />
              <span>Вы точно человек?</span>
            </div>

            <button 
              onClick={sendCode}
              className="btn-primary w-full"
            >
              Отправить код
            </button>

            <button 
              onClick={() => setStep('method')}
              className="w-full text-gray-400 hover:text-white"
            >
              ← Назад
            </button>
          </div>
        )}

        {/* Ввод кода */}
        {step === 'code' && (
          <div className="space-y-4">
            <div className="text-center mb-6">
              <div className="text-4xl mb-2">⏳</div>
              <p className="text-gray-400">
                Осталось: {timer} сек
              </p>
            </div>

            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
              placeholder="Введите 6-значный код"
              className="input-field text-center text-2xl tracking-widest"
              maxLength={6}
            />

            <button 
              onClick={verifyCode}
              className="btn-primary w-full"
            >
              Продолжить
            </button>

            {timer <= 0 && (
              <button 
                onClick={sendCode}
                className="w-full text-red-500 hover:text-red-400"
              >
                Отправить код повторно
              </button>
            )}

            <button 
              onClick={() => setStep('email')}
              className="w-full text-gray-400 hover:text-white"
            >
              ← Изменить email
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
