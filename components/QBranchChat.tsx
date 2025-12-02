import React, { useState, useRef, useEffect } from 'react';
import { streamQBranchChat } from '../services/geminiService';
import { ChatMessage } from '../types';

export const QBranchChat: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Q-Branch here. I presume you need assistance with your beverage logistics? Do make it quick, 007, I have gadgets to calibrate." }
  ]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isStreaming) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsStreaming(true);

    try {
      // Create a temporary model message for streaming
      setMessages(prev => [...prev, { role: 'model', text: '' }]);
      
      // Pass HISTORY (excluding the empty one we just added) to the service
      const historyForApi = messages.map(m => ({role: m.role, text: m.text}));
      
      const stream = await streamQBranchChat(historyForApi, userMsg);
      
      let fullResponse = "";
      
      for await (const chunk of stream) {
         const chunkText = chunk.text();
         fullResponse += chunkText;
         
         setMessages(prev => {
           const newArr = [...prev];
           newArr[newArr.length - 1] = { role: 'model', text: fullResponse };
           return newArr;
         });
      }
      
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', text: "Connection terminated. Check your frequency (API Key).", isError: true }]);
    } finally {
      setIsStreaming(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto h-[600px] flex flex-col glass-panel rounded-xl border border-bond-gold/30 overflow-hidden">
      <div className="bg-bond-slate p-4 border-b border-gray-800 flex justify-between items-center">
        <h2 className="text-xl font-serif text-bond-gold">Q-Branch Secure Line</h2>
        <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_#22c55e]"></div>
      </div>

      <div className="flex-grow overflow-y-auto p-4 space-y-4 custom-scrollbar bg-black/50">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] rounded-lg p-3 text-sm leading-relaxed
              ${msg.role === 'user' 
                ? 'bg-bond-slate border border-gray-700 text-gray-200 rounded-br-none' 
                : 'bg-bond-gold/10 border border-bond-gold/20 text-gray-300 rounded-bl-none'
              } ${msg.isError ? 'border-red-500 text-red-400' : ''}`}>
              {msg.role === 'model' && <span className="block text-[10px] text-bond-gold uppercase tracking-wider mb-1 font-bold">Q</span>}
              {msg.text}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSubmit} className="p-4 bg-bond-slate border-t border-gray-800 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask Q about substitutions, techniques, or etiquette..."
          className="flex-grow bg-black/50 border border-gray-700 rounded px-4 py-2 text-sm text-white focus:outline-none focus:border-bond-gold placeholder-gray-600"
          disabled={isStreaming}
        />
        <button 
          type="submit"
          disabled={isStreaming || !input.trim()}
          className="bg-bond-gold text-black font-bold uppercase text-xs px-6 py-2 rounded hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Send
        </button>
      </form>
    </div>
  );
};