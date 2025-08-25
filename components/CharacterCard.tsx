
import React from 'react';
import type { Character } from '../types';
import { RACES, GENDERS, VOICES } from '../constants';
import { TrashIcon } from './icons/TrashIcon';

interface CharacterCardProps {
    character: Character;
    index: number;
    onUpdate: (id: string, character: Character) => void;
    onDelete: (id: string) => void;
}

export const CharacterCard: React.FC<CharacterCardProps> = ({ character, index, onUpdate, onDelete }) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        onUpdate(character.id, { ...character, [e.target.name]: e.target.value });
    };

    const handleRaceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const value = e.target.value;
        onUpdate(character.id, { ...character, race: value });
    };

    return (
        <div className="bg-gray-700/50 p-4 rounded-lg border border-gray-600 relative">
            <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-semibold text-purple-300">Character #{index + 1}</h3>
                <button onClick={() => onDelete(character.id)} className="text-gray-400 hover:text-red-500 transition-colors p-1 rounded-full -mt-1 -mr-1">
                    <TrashIcon />
                </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label htmlFor={`race-${character.id}`} className="block text-sm font-medium text-gray-300 mb-1">Race/Ethnicity</label>
                    <select id={`race-${character.id}`} name="race" value={character.race} onChange={handleRaceChange} className="w-full bg-gray-800 border border-gray-600 rounded-md py-2 px-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500">
                        {RACES.map(r => <option key={r} value={r}>{r}</option>)}
                        <option value="custom">Other (Specify Below)</option>
                    </select>
                </div>

                <div>
                    <label htmlFor={`gender-${character.id}`} className="block text-sm font-medium text-gray-300 mb-1">Gender</label>
                    <select id={`gender-${character.id}`} name="gender" value={character.gender} onChange={handleChange} className="w-full bg-gray-800 border border-gray-600 rounded-md py-2 px-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500">
                        {GENDERS.map(g => <option key={g} value={g}>{g}</option>)}
                    </select>
                </div>

                <div>
                    <label htmlFor={`age-${character.id}`} className="block text-sm font-medium text-gray-300 mb-1">Age</label>
                    <input type="text" id={`age-${character.id}`} name="age" value={character.age} onChange={handleChange} className="w-full bg-gray-800 border border-gray-600 rounded-md py-2 px-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
                </div>

                <div>
                    <label htmlFor={`voice-${character.id}`} className="block text-sm font-medium text-gray-300 mb-1">Voice</label>
                    <select id={`voice-${character.id}`} name="voice" value={character.voice} onChange={handleChange} className="w-full bg-gray-800 border border-gray-600 rounded-md py-2 px-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500">
                        {VOICES.map(v => <option key={v} value={v}>{v}</option>)}
                    </select>
                </div>

                <div>
                    <label htmlFor={`outfit-${character.id}`} className="block text-sm font-medium text-gray-300 mb-1">Outfit</label>
                    <input type="text" id={`outfit-${character.id}`} name="outfit" value={character.outfit} onChange={handleChange} className="w-full bg-gray-800 border border-gray-600 rounded-md py-2 px-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
                </div>
                
                <div>
                    <label htmlFor={`hairstyle-${character.id}`} className="block text-sm font-medium text-gray-300 mb-1">Hairstyle</label>
                    <input type="text" id={`hairstyle-${character.id}`} name="hairstyle" value={character.hairstyle} onChange={handleChange} className="w-full bg-gray-800 border border-gray-600 rounded-md py-2 px-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
                </div>
                
                <div className="md:col-span-2">
                    <label htmlFor={`description-${character.id}`} className="block text-sm font-medium text-gray-300 mb-1">Description / Action</label>
                    <textarea id={`description-${character.id}`} name="description" value={character.description} onChange={handleChange} rows={2} className="w-full bg-gray-800 border border-gray-600 rounded-md py-2 px-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
                </div>
            </div>
        </div>
    );
};
