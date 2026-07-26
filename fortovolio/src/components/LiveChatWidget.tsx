import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, X, Wifi, User, Sparkles } from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  time: string;
}

export const LiveChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputMsg, setInputMsg] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'bot',
      text: 'Halo! Selamat datang di PRONET. Saya asisten virtual PRONET. Ada yang bisa saya bantu terkait paket internet atau area coverage?',
      time: 'Baru saja'
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSend = (textToSend?: string) => {
    const text = textToSend || inputMsg;
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputMsg('');

    // Simulated Auto Bot Reply
    setTimeout(() => {
      let botAnswer = 'Terima kasih telah menghubungi PRONET. Silakan pilih menu pendaftaran atau WhatsApp Customer Service kami untuk respon langsung dari tim teknis!';
      const query = text.toLowerCase();

      if (query.includes('murah') || query.includes('lite') || query.includes('harga')) {
        botAnswer = 'Paket termurah kami adalah Paket Lite 10 Mbps seharga Rp150.000/bulan (100% Unlimited tanpa FUP)! Sangat cocok untuk kebutuhan browsing & sekolah online.';
      } else if (query.includes('family') || query.includes('game') || query.includes('streaming')) {
        botAnswer = 'Untuk streaming HD & gaming low ping, kami merekomendasikan Paket Family 15 Mbps seharga Rp200.000/bulan yang paling populer!';
      } else if (query.includes('fup') || query.includes('kuota')) {
        botAnswer = 'Semua paket internet PRONET 100% UNLIMITED TANPA FUP! Kecepatan Anda tidak akan diturunkan.';
      } else if (query.includes('pasang') || query.includes('instalasi') || query.includes('gratis')) {
        botAnswer = 'Biaya pendaftaran gratis promo untuk Paket Family & PRO! Waktu pemasangan hanya 1-2 hari kerja setelah survey lokasi.';
      } else if (query.includes('bayar') || query.includes('pembayaran')) {
        botAnswer = 'Pembayaran bisa via Transfer Bank, QRIS, Indomaret/Alfamart, Gopay, OVO, dan Dana.';
      }

      const botMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        text: botAnswer,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, botMsg]);
    }, 800);
  };

  return (
    <div className="fixed bottom-6 left-6 z-40 pointer-events-none">
      
      {isOpen ? (
        <div className="w-80 sm:w-88 h-[420px] rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden pointer-events-auto animate-fadeIn">
          
          {/* Header */}
          <div className="p-3.5 bg-gradient-to-r from-[#0F4CFF] to-blue-700 text-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                <Bot className="w-5 h-5 text-amber-300" />
              </div>
              <div>
                <h4 className="text-xs font-bold leading-tight">PRONET AI Assistant</h4>
                <p className="text-[10px] text-blue-200 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Siap Melayani 24/7
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-lg hover:bg-white/10 text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Body */}
          <div className="flex-1 p-3 overflow-y-auto space-y-3 bg-[#F5F7FA] dark:bg-slate-950 text-xs">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex gap-2 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {m.sender === 'bot' && (
                  <div className="w-6 h-6 rounded-full bg-[#0F4CFF] text-white flex items-center justify-center shrink-0 mt-1">
                    <Wifi className="w-3.5 h-3.5" />
                  </div>
                )}
                <div
                  className={`max-w-[78%] p-3 rounded-2xl ${
                    m.sender === 'user'
                      ? 'bg-[#0F4CFF] text-white rounded-br-none'
                      : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 rounded-bl-none shadow-sm'
                  }`}
                >
                  <p>{m.text}</p>
                  <span className="text-[9px] opacity-70 block text-right mt-1">{m.time}</span>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestions */}
          <div className="px-3 py-1.5 bg-slate-100 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex gap-1.5 overflow-x-auto text-[10px]">
            <button
              onClick={() => handleSend('Berapa harga paket termurah?')}
              className="px-2 py-1 rounded-full bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 whitespace-nowrap border border-slate-200 dark:border-slate-700 hover:border-[#0F4CFF]"
            >
              💰 Paket Termurah
            </button>
            <button
              onClick={() => handleSend('Apakah benar tanpa FUP?')}
              className="px-2 py-1 rounded-full bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 whitespace-nowrap border border-slate-200 dark:border-slate-700 hover:border-[#0F4CFF]"
            >
              ⚡ Bebas FUP
            </button>
            <button
              onClick={() => handleSend('Berapa lama pemasangan?')}
              className="px-2 py-1 rounded-full bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 whitespace-nowrap border border-slate-200 dark:border-slate-700 hover:border-[#0F4CFF]"
            >
              🛠️ Lama Pasang
            </button>
          </div>

          {/* Input Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-2 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center gap-1.5"
          >
            <input
              type="text"
              placeholder="Ketik pertanyaan Anda..."
              value={inputMsg}
              onChange={(e) => setInputMsg(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none"
            />
            <button
              type="submit"
              className="p-2 rounded-xl bg-[#0F4CFF] text-white hover:bg-blue-700"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="pointer-events-auto p-3.5 rounded-full bg-[#0F4CFF] hover:bg-blue-700 text-white shadow-xl shadow-blue-500/30 hover:scale-105 transition-all flex items-center gap-2 group"
          title="Tanya PRONET AI Bot"
        >
          <Bot className="w-5 h-5 text-amber-300" />
          <span className="text-xs font-bold hidden sm:inline">Live Assistant</span>
        </button>
      )}

    </div>
  );
};
