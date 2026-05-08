import { useState, useEffect, useCallback } from 'react';
import { InferenceClient } from '@huggingface/inference';
import { useToast } from '../../context/ToastContext';

const CHAT_STORAGE_KEY = 'iss_chat_history';

export function useChat(issData, newsData) {
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem(CHAT_STORAGE_KEY);
    return saved ? JSON.parse(saved) : [{ role: 'assistant', content: "Hello! I'm your ISS Dashboard assistant. Ask me anything about the current ISS location, speed, astronauts, or latest space news!" }];
  });
  const [isTyping, setIsTyping] = useState(false);
  const { addToast } = useToast();

  useEffect(() => {
    localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(messages.slice(-30)));
  }, [messages]);

  const clearChat = () => {
    setMessages([{ role: 'assistant', content: "Chat cleared. How can I help you today?" }]);
    addToast("Chat cleared", "info");
  };

  const sendMessage = useCallback(async (userMsg) => {
    if (!userMsg.trim()) return;

    const newMessages = [...messages, { role: 'user', content: userMsg }];
    setMessages(newMessages);
    setIsTyping(true);

    try {
      const apiKey = import.meta.env.VITE_AI_TOKEN;
      
      const client = new InferenceClient(apiKey);
      
      const headlines = newsData.articles.map(a => a.title).join("; ");
      const astros = issData.astronauts.map(a => a.name).join(", ");
      
      const systemContent = `You are an assistant for a dashboard. You MUST ONLY answer questions using the following provided data. DO NOT use outside knowledge. DO NOT guess. If the answer is not in the data, say "I can only answer based on current dashboard data."
  DATA:
  - ISS Current Location: Lat ${issData.currentLat?.toFixed(4)}, Lng ${issData.currentLng?.toFixed(4)}
  - ISS Speed: ${issData.speed} km/h
  - Nearest Place: ${issData.locationName}
  - Astronauts in space: ${issData.astrosCount} (${astros})
  - Latest News Headlines: ${headlines}`;

      // Build chat history
      const chatHistory = newMessages.map(msg => ({
        role: msg.role === 'ai' ? 'assistant' : msg.role,
        content: msg.content
      }));

      const chatCompletion = await client.chatCompletion({
        model: "openai/gpt-oss-20b:groq",
        messages: [
          { role: "system", content: systemContent },
          ...chatHistory
        ],
        max_tokens: 150,
      });

      const aiResponse = chatCompletion.choices[0].message.content.trim();
      setMessages(prev => [...prev, { role: 'assistant', content: aiResponse }]);

    } catch (error) {
      console.error(error);
      addToast("Failed to get AI response", "error");
      setMessages(prev => [...prev, { role: 'assistant', content: "Sorry, I'm having trouble connecting to my brain right now." }]);
    } finally {
      setIsTyping(false);
    }
  }, [messages, issData, newsData, addToast]);

  return {
    messages,
    isTyping,
    sendMessage,
    clearChat
  };
}
