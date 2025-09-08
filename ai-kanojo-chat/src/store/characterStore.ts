import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { characters as defaultCharacters, Character } from '@/lib/characters';

interface CharacterState {
  characters: Character[];
  addCharacter: (character: Omit<Character, 'id'>) => Character;
  getCharacterById: (id: string) => Character | undefined;
}

export const useCharacterStore = create<CharacterState>()(
  persist(
    (set, get) => ({
      characters: defaultCharacters,
      addCharacter: (characterData) => {
        const newCharacter: Character = {
          ...characterData,
          id: `custom-${Date.now()}`,
        };
        set((state) => ({
          characters: [...state.characters, newCharacter],
        }));
        return newCharacter;
      },
      getCharacterById: (id) => get().characters.find(c => c.id === id),
    }),
    {
      name: 'character-storage', // unique name
    }
  )
);
