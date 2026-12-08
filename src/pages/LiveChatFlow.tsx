import React, { useState } from 'react';
import { X, Send } from 'lucide-react';
import type { ScreenRoute } from '../types';

interface LiveChatFlowProps {
  onClose: () => void;
  onNavigate: (route: ScreenRoute) => void;
}

interface ChatMessage {
  id: string;
  sender: 'doctor' | 'user';
  text: string;
  time: string;
}

export const LiveChatFlow: React.FC<LiveChatFlowProps> = ({ onClose, onNavigate }) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      sender: 'doctor',
      text: 'Welcome to the SuwaDoc LK Live Chat. We have connected you with Dr. Nimal Bandara (SLMC 24819). Please briefly describe the reason for your inquiry.',
      time: 'Now',
    },
  ]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    const userText = input.trim();
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text: userText, time },
    ]);
    setInput('');

    setTimeout(() => {
      const lower = userText.toLowerCase();
      let reply =
        'Thank you for sharing that. Based on your description, stay well hydrated and monitor your symptoms. If you need a digital prescription or medical certificate, please switch to a Medical Video Consultation.';
      if (lower.includes('fever') || lower.includes('dengue')) {
        reply =
          'For fever in Sri Lanka, please avoid NSAIDs (like Ibuprofen/Aspirin) and use Paracetamol only until Dengue is ruled out. If fever persists beyond 48 hours, an FBC & Dengue NS1 test is advised.';
      } else if (lower.includes('stomach') || lower.includes('gastritis')) {
        reply =
          'For mild stomach pain or gastritis, avoid spicy/oily foods and caffeine, and take small frequent meals. If pain is severe or persistent, we can arrange a quick video consultation.';
      }
      setMessages((prev) => [
        ...prev,
        { id: `d-${Date.now()}`, sender: 'doctor', text: reply, time },
      ]);
    }, 600);
  };

  return (
    <div className="min-h-full bg-[#F5F7FA] flex flex-col">
      <div className="px-4 py-3.5 bg-white border-b border-slate-200 flex items-center justify-between sticky top-0 z-10">
        <div>
          <span className="text-[15px] font-semibold text-slate-900">Live-Chat</span>
          <p className="text-[11px] text-emerald-600 font-medium">
            Dr. Nimal Bandara • Online
          </p>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 rounded-full hover:bg-slate-100 text-slate-600"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 p-4 space-y-3 overflow-y-auto">
        <div className="text-[11px] text-slate-500 text-center bg-white/80 rounded-xl p-2.5 border border-slate-200/70">
          You will receive general medical advice based on current SLMC guidelines. No
          prescriptions or sick notes are issued in Live Chat.
        </div>

        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed shadow-sm ${
                m.sender === 'user'
                  ? 'bg-[#0066CC] text-white rounded-tr-sm'
                  : 'bg-white text-slate-800 border border-slate-200/70 rounded-tl-sm'
              }`}
            >
              <p>{m.text}</p>
              <p
                className={`text-[10px] mt-1 text-right ${
                  m.sender === 'user' ? 'text-blue-100' : 'text-slate-400'
                }`}
              >
                {m.time}
              </p>
            </div>
          </div>
        ))}

        {messages.length >= 3 && (
          <div className="pt-2">
            <button
              onClick={() => onNavigate({ name: 'video-consultation' })}
              className="w-full py-2.5 rounded-xl bg-blue-50 text-[#0066CC] border border-blue-200 text-xs font-semibold"
            >
              Need a prescription or sick note? Switch to Video Consultation →
            </button>
          </div>
        )}
      </div>

      <form
        onSubmit={handleSend}
        className="p-3 bg-white border-t border-slate-200 flex items-center gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder='e.g. "I have stomach pain"'
          className="flex-1 px-4 py-2.5 rounded-full bg-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-[#0066CC]"
        />
        <button
          type="submit"
          className="w-10 h-10 rounded-full bg-[#0066CC] text-white flex items-center justify-center shrink-0 hover:bg-[#0055AA]"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
