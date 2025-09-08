'use client';

import Link from 'next/link';
import { useCharacterStore } from '@/store/characterStore';
import { useEffect, useState } from 'react';

export default function Home() {
  const characters = useCharacterStore((state) => state.characters);
  // This state is used to ensure the component only renders on the client
  // where localStorage is available, preventing a hydration mismatch.
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return null; // or a loading spinner
  }

  return (
    <main className="container mx-auto p-4 pt-16">
      <h1 className="text-5xl font-bold mb-8 text-center">AIカノジョを選んでね</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {characters.map((char) => (
            <Link key={char.id} href={`/chat/${char.id}`}>
              <div className="bg-gray-800 rounded-lg shadow-lg p-6 hover:bg-gray-700 transition-colors cursor-pointer h-full flex flex-col">
                <h2 className="text-2xl font-bold mb-2">{char.name}</h2>
                <p className="text-gray-400 flex-grow">{char.description}</p>
              </div>
            </Link>
          ))}
          <Link href="/create">
            <div className="bg-green-600 rounded-lg shadow-lg p-6 hover:bg-green-500 transition-colors cursor-pointer h-full flex items-center justify-center text-center">
              <h2 className="text-2xl font-bold">✨ 自分で作る ✨</h2>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
