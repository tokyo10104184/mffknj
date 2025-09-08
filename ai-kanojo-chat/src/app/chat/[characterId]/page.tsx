'use client';

import { useState, useEffect, useRef } from 'react';
import { useParams } from 'next/navigation';
import { useCharacterStore } from '@/store/characterStore';
import type { Character } from '@/lib/characters';
import Link from 'next/link';

interface Message {
  sender: 'user' | 'ai';
  text: string;
}

export default function ChatPage() {
  const [character, setCharacter] = useState<Character | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const params = useParams();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const getCharacterById = useCharacterStore((state) => state.getCharacterById);

  useEffect(() => {
    const characterId = params.characterId;
    if (characterId && typeof characterId === 'string') {
      const foundCharacter = getCharacterById(characterId);
      if (foundCharacter) {
        setCharacter(foundCharacter);
        // Only set initial message if chat is empty
        if (messages.length === 0) {
          setMessages([{ sender: 'ai', text: `こんにちは！ ${foundCharacter.name}だよ。何か話そ！` }]);
        }
      }
    }
  }, [params.characterId, getCharacterById, messages.length]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading || !character) return;

    const userMessage: Message = { sender: 'user', text: input };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newMessages,
          systemPrompt: character.systemPrompt,
        }),
      });

      if (!response.ok) {
        throw new Error('API request failed');
      }

      const data = await response.json();
      const aiResponse: Message = { sender: 'ai', text: data.reply };
      setMessages(prev => [...prev, aiResponse]);

    } catch (error) {
      console.error('Error fetching AI response:', error);
      const errorResponse: Message = { sender: 'ai', text: 'ごめんなさい、ちょっと調子が悪いみたい...' };
      setMessages(prev => [...prev, errorResponse]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!character) {
    return (
      <div className="bg-gray-900 text-white min-h-screen flex flex-col items-center justify-center">
        <p className="text-xl">キャラクターを読み込み中...</p>
        <Link href="/" className="text-blue-400 hover:underline mt-4">
          キャラクター選択に戻る
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-900 text-white h-screen flex flex-col">
      <header className="bg-gray-800 p-4 shadow-md flex items-center sticky top-0 z-10">
        <Link href="/" className="text-2xl mr-4">←</Link>
        <h1 className="text-xl font-bold">{character.name} とのチャット</h1>
      </header>

      <main className="flex-1 overflow-y-auto p-4">
        <div className="space-y-4">
          {messages.map((msg, index) => (
            <div key={index} className={`flex items-end gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              {msg.sender === 'ai' && <div className="w-8 h-8 rounded-full bg-gray-600 flex-shrink-0"></div>}
              <div className={`max-w-xs md:max-w-md lg:max-w-lg rounded-lg px-4 py-2 ${msg.sender === 'user' ? 'bg-blue-600 rounded-br-none' : 'bg-gray-700 rounded-bl-none'}`}>
                <p className="break-words">{msg.text}</p>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex items-end gap-2 justify-start">
              <div className="w-8 h-8 rounded-full bg-gray-600 flex-shrink-0"></div>
              <div className="max-w-xs md:max-w-md lg:max-w-lg rounded-lg px-4 py-2 bg-gray-700 rounded-bl-none">
                <p className="animate-pulse">...</p>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </main>

      <footer className="p-4 bg-gray-800 sticky bottom-0">
        <form onSubmit={handleSendMessage} className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 p-2 rounded bg-gray-700 border border-gray-600 focus:outline-none focus:border-blue-500 text-white"
            placeholder={isLoading ? "考え中..." : "メッセージを入力..."}
            autoComplete="off"
            disabled={isLoading}
          />
          <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded disabled:opacity-50" disabled={isLoading || !input.trim()}>
            {isLoading ? '...' : '送信'}
          </button>
        </form>
      </footer>
    </div>
  );
}
