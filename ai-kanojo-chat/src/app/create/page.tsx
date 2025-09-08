'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCharacterStore } from '@/store/characterStore';
import Link from 'next/link';

export default function CreateCharacterPage() {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [systemPrompt, setSystemPrompt] = useState('');
  const router = useRouter();
  const addCharacter = useCharacterStore((state) => state.addCharacter);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !description || !systemPrompt) return;

    const newCharacter = addCharacter({
      name,
      description,
      systemPrompt,
    });
    router.push(`/chat/${newCharacter.id}`);
  };

  return (
    <main className="flex flex-col items-center p-4">
        <div className="w-full max-w-lg mt-8">
            <div className="self-start w-full">
                <Link href="/" className="text-blue-400 hover:underline mb-8">
                    &larr; キャラクター選択に戻る
                </Link>
            </div>
            <h1 className="text-4xl font-bold my-8 text-center">AIカノジョをプロデュースしよう</h1>
            <form onSubmit={handleSubmit} className="w-full bg-gray-800 p-8 rounded-lg shadow-lg">
                <div className="mb-4">
                <label htmlFor="name" className="block text-gray-300 text-sm font-bold mb-2">
                    名前
                </label>
                <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="shadow appearance-none border rounded w-full py-2 px-3 bg-gray-700 border-gray-600 text-white leading-tight focus:outline-none focus:shadow-outline"
                    required
                />
                </div>
                <div className="mb-4">
                <label htmlFor="description" className="block text-gray-300 text-sm font-bold mb-2">
                    どんな子？ (短い説明)
                </label>
                <textarea
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="shadow appearance-none border rounded w-full py-2 px-3 bg-gray-700 border-gray-600 text-white leading-tight focus:outline-none focus:shadow-outline h-24"
                    required
                />
                </div>
                <div className="mb-6">
                <label htmlFor="systemPrompt" className="block text-gray-300 text-sm font-bold mb-2">
                    AIへの指示 (プロンプト)
                </label>
                <textarea
                    id="systemPrompt"
                    value={systemPrompt}
                    onChange={(e) => setSystemPrompt(e.target.value)}
                    className="shadow appearance-none border rounded w-full py-2 px-3 bg-gray-700 border-gray-600 text-white leading-tight focus:outline-none focus:shadow-outline h-40"
                    placeholder="例: あなたは「さくら」という名前の、少し照れ屋な後輩です。敬語で話しますが、時々タメ口になります。"
                    required
                />
                </div>
                <div className="flex items-center justify-between">
                <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline w-full disabled:opacity-50"
                    disabled={!name || !description || !systemPrompt}
                >
                    この子と話す！
                </button>
                </div>
            </form>
        </div>
    </div>
  );
}
