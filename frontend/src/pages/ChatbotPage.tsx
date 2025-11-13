import { useEffect, useMemo, useState } from 'react';
import api from '../lib/api';
import type { Food, Remedy } from '../types';

interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
}

const systemIntro =
  'Namaste! I am AnnapurnaAI, your Ayurvedic food guide. Share how you feel or conditions you wish to balance, and I will suggest nourishing paths.';

const ChatbotPage: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { id: 'intro', sender: 'ai', text: systemIntro },
  ]);
  const [input, setInput] = useState('');
  const [foods, setFoods] = useState<Food[]>([]);
  const [remedies, setRemedies] = useState<Remedy[]>([]);

  useEffect(() => {
    const load = async () => {
      const [foodsRes, remediesRes] = await Promise.all([
        api.get<{ foods: Food[] }>('/recommendations/foods'),
        api.get<{ remedies: Remedy[] }>('/recommendations/remedies'),
      ]);
      setFoods(foodsRes.data.foods);
      setRemedies(remediesRes.data.remedies);
    };
    load().catch(console.error);
  }, []);

  const knowledgeBase = useMemo(() => {
    const byDisease = new Map<string, { foods: Food[]; remedies: Remedy[] }>();
    for (const food of foods) {
      for (const disease of food.diseases) {
        const entry = byDisease.get(disease) || { foods: [], remedies: [] };
        entry.foods.push(food);
        byDisease.set(disease, entry);
      }
    }
    for (const remedy of remedies) {
      for (const disease of remedy.diseases) {
        const entry = byDisease.get(disease) || { foods: [], remedies: [] };
        entry.remedies.push(remedy);
        byDisease.set(disease, entry);
      }
    }
    return byDisease;
  }, [foods, remedies]);

  const respond = (prompt: string) => {
    const lower = prompt.toLowerCase();
    const matched = Array.from(knowledgeBase.keys()).filter((key) => lower.includes(key));
    if (matched.length) {
      const responseLines = matched.slice(0, 2).map((condition) => {
        const entry = knowledgeBase.get(condition);
        if (!entry) return '';
        const foodLines = entry.foods.slice(0, 2).map((food) => `• ${food.name}: ${food.benefits[0] ?? ''}`).join('\n');
        const remedyLines = entry.remedies
          .slice(0, 1)
          .map((remedy) => `Try ${remedy.title.toLowerCase()} — ${remedy.use}`)
          .join('\n');
        return `For ${condition}, nourish yourself with:\n${foodLines}\n${remedyLines}`;
      });
      return `${responseLines.join('\n\n')}\n\nRemember to eat mindfully and honour your dosha rhythm.`;
    }
    return "I couldn't pinpoint a specific dosha imbalance from that. Share any symptoms or goals, and I'll curate foods to support you.";
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!input.trim()) return;
    const userMessage: Message = { id: crypto.randomUUID(), sender: 'user', text: input.trim() };
    const reply: Message = {
      id: crypto.randomUUID(),
      sender: 'ai',
      text: respond(input.trim()),
    };
    setMessages((prev) => [...prev, userMessage, reply]);
    setInput('');
  };

  return (
    <div className="flex min-h-screen flex-col bg-earth-light pt-24">
      <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col rounded-3xl border border-earth-dark/20 bg-white px-4 py-8 shadow-lg md:px-8">
        <div className="mb-6">
          <p className="text-sm uppercase tracking-[0.3em] text-earth-dark">Chatbot</p>
          <h1 className="mt-2 font-heading text-3xl text-earth-forest">Ayurvedic Companion</h1>
          <p className="mt-2 text-earth-dark">
            Ask about foods, lifestyle, or remedies. AnnapurnaAI blends ancestral wisdom with your present needs.
          </p>
        </div>
        <div className="flex-1 space-y-4 overflow-y-auto rounded-3xl bg-earth-light/40 p-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm ${
                message.sender === 'user'
                  ? 'ml-auto bg-earth-forest text-earth-light'
                  : 'bg-white text-earth-deep'
              }`}
            >
              {message.text.split('\n').map((line, idx) => (
                <p key={`${message.id}-${idx}`} className="whitespace-pre-wrap">
                  {line}
                </p>
              ))}
            </div>
          ))}
        </div>
        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3 md:flex-row">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="E.g. I feel anxious and have trouble sleeping..."
            className="flex-1 rounded-full border border-earth-dark/30 bg-earth-light/40 px-4 py-3 text-sm outline-none transition focus:border-earth-forest focus:ring-2 focus:ring-earth-forest/40"
          />
          <button
            type="submit"
            className="rounded-full bg-earth-forest px-6 py-3 text-xs font-semibold uppercase tracking-widest text-earth-light transition hover:bg-earth-deep"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatbotPage;
