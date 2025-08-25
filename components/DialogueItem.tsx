
import React from 'react';
import type { Character, Dialogue } from '../types';
import { TrashIcon } from './icons/TrashIcon';

interface DialogueItemProps {
    dialogue: Dialogue;
    characters: Character[];
    onUpdate: (id: string, dialogue: Dialogue) => void;
    onDelete: (id: string) => void;
}

export const DialogueItem: React.FC<DialogueItemProps> = ({ dialogue, characters, onUpdate, onDelete }) => {
    const handleChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
        onUpdate(dialogue.id, { ...dialogue, [e.target.name]: e.target.value });
    };

    return (
        <div className="flex items-center gap-3 bg-gray-700/50 p-3 rounded-lg border border-gray-600">
            <select
                name="characterId"
                value={dialogue.characterId}
                onChange={handleChange}
                className="bg-gray-800 border border-gray-600 rounded-md py-2 px-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 flex-shrink-0"
            >
                {characters.map((char, index) => (
                    <option key={char.id} value={char.id}>
                        Char #{index + 1} ({char.race})
                    </option>
                ))}
            </select>
            <input
                type="text"
                name="line"
                value={dialogue.line}
                onChange={handleChange}
                placeholder="Enter dialogue line..."
                className="w-full bg-gray-800 border border-gray-600 rounded-md py-2 px-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
            <button onClick={() => onDelete(dialogue.id)} className="text-gray-400 hover:text-red-500 transition-colors p-2 rounded-full flex-shrink-0">
                <TrashIcon />
            </button>
        </div>
    );
};
