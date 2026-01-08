import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot } from 'lucide-react';
import { sendMessageToGemini } from '../services/geminiService';
import { ChatMessage, Property } from '../types';
import { GenerateContentResponse } from '@google/genai';

interface AIChatBotProps {
  properties: Property[];
  onAction?: (name: string, args: any) => void;
}

export const AIChatBot: React.FC<AIChatBotProps> = ({ properties, onAction }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'Olá! Sou o assistente virtual da LuxHome. Como posso ajudar você a encontrar seu imóvel hoje?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      setMessages(prev => [...prev, { role: 'model', text: '' }]);
      
      const streamResponse = await sendMessageToGemini(userMessage, properties);
      
      let fullText = '';
      let functionCallProcessed = false;
      
      for await (const chunk of streamResponse) {
        const c = chunk as GenerateContentResponse;
        
        // Processar chamadas de função se existirem no chunk
        if (c.functionCalls && c.functionCalls.length > 0) {
          for (const fc of c.functionCalls) {
            console.log("Bot Action:", fc.name, fc.args);
            if (onAction) {
              onAction(fc.name, fc.args);
              functionCallProcessed = true;
            }
          }
        }

        // Tentar extrair texto se existir no chunk
        let textChunk = "";
        try {
          // O getter .text pode retornar undefined se não houver texto
          textChunk = c.text || "";
        } catch (e) {
          // Fallback silencioso se o chunk não for de texto
        }

        fullText += textChunk;

        if (textChunk) {
          setMessages(prev => {
            const newMessages = [...prev];
            newMessages[newMessages.length - 1] = { role: 'model', text: fullText };
            return newMessages;
          });
        }
      }

      // Se após o stream o texto ainda estiver vazio e processamos uma ação
      if (fullText === '' && functionCallProcessed) {
          setMessages(prev => {
              const newMessages = [...prev];
              newMessages[newMessages.length - 1] = { role: 'model', text: 'Certamente! Redirecionando você agora mesmo...' };
              return newMessages;
          });
      } else if (fullText === '') {
          setMessages(prev => {
              const newMessages = [...prev];
              newMessages[newMessages.length - 1] = { role: 'model', text: 'Entendido. Em que mais posso ajudar?' };
              return newMessages;
          });
      }

    } catch (error: any) {
      console.error("Error communicating with AI:", error);
      const errorMsg = error?.message || "";
      let responseText = 'Desculpe, tive um problema ao processar sua solicitação. Tente novamente.';
      
      if (errorMsg.includes("403") || errorMsg.includes("permission")) {
          responseText = 'Desculpe, estou com uma limitação temporária de acesso ao serviço. Por favor, tente novamente em instantes ou entre em contato com nosso suporte.';
      }

      setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 bg-[#C7A97B] text-white p-4 rounded-full shadow-lg hover:bg-[#B39366] transition-all transform hover:scale-110"
          aria-label="Abrir chat"
        >
          <MessageCircle className="w-8 h-8" />
        </button>
      )}

      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-full max-w-sm bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-stone-200 h-[500px]">
          <div className="bg-[#5D5447] text-white p-4 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Bot className="w-5 h-5" />
              <span className="font-semibold">Assistant LuxHome</span>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white"
              aria-label="Fechar chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-grow overflow-y-auto p-4 bg-stone-50 space-y-4">
            {messages.map((msg, idx) => (
              <div 
                key={idx} 
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div 
                  className={`max-w-[85%] p-3 rounded-lg text-sm leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-[#C7A97B] text-white rounded-br-none shadow-md' 
                      : 'bg-white text-stone-700 border border-stone-200 rounded-bl-none shadow-sm'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white p-3 rounded-lg border border-stone-200 rounded-bl-none shadow-sm">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-stone-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-stone-400 rounded-full animate-bounce delay-75"></div>
                    <div className="w-2 h-2 bg-stone-400 rounded-full animate-bounce delay-150"></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-4 bg-white border-t border-stone-200">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Pergunte sobre um imóvel..."
                className="flex-grow p-2 border border-stone-300 rounded focus:outline-none focus:border-[#C7A97B] text-sm"
                disabled={isLoading}
              />
              <button 
                onClick={handleSend}
                disabled={isLoading || !input.trim()}
                className="bg-[#5D5447] text-white p-2 rounded hover:bg-[#4A4238] disabled:opacity-50 transition-colors"
                aria-label="Enviar mensagem"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};