
import React, { useState, useEffect, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import type { Character, Dialogue, EnvironmentSettings } from './types';
import { generatePrompts } from './services/geminiService';
import { useDebounce } from './hooks/useDebounce';
import { CharacterCard } from './components/CharacterCard';
import { DialogueItem } from './components/DialogueItem';
import { EnvironmentPanel } from './components/EnvironmentPanel';
import { OutputPanel } from './components/OutputPanel';
import { PlusIcon } from './components/icons/PlusIcon';

const App: React.FC = () => {
    const [characters, setCharacters] = useState<Character[]>([
        { id: uuidv4(), race: 'Indonesian', gender: 'Female', age: '25', outfit: 'Batik dress', hairstyle: 'Long black hair', voice: 'Soft-spoken', description: 'A friendly programmer' }
    ]);
    const [dialogues, setDialogues] = useState<Dialogue[]>([
        { id: uuidv4(), characterId: characters[0].id, line: 'Hello, welcome to my world!' }
    ]);
    const [environment, setEnvironment] = useState<EnvironmentSettings>({
        setting: 'A modern co-working space in Jakarta',
        lighting: 'Golden Hour',
        cameraAngle: 'Eye-level',
        shotType: 'Medium shot',
        style: 'Cinematic, hyper-realistic'
    });

    const [englishPrompt, setEnglishPrompt] = useState('');
    const [indonesianPrompt, setIndonesianPrompt] = useState('');
    const [jsonPrompt, setJsonPrompt] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const debouncedCharacters = useDebounce(characters, 500);
    const debouncedDialogues = useDebounce(dialogues, 500);
    const debouncedEnvironment = useDebounce(environment, 500);

    const buildBasePrompt = useCallback(() => {
        let prompt = `Scene: ${environment.setting}. `;
        prompt += `The style is ${environment.style}. `;
        prompt += `Lighting is ${environment.lighting}. `;
        prompt += `Shot with a ${environment.cameraAngle} camera angle, using a ${environment.shotType}. `;
        
        prompt += 'Characters: ';
        characters.forEach((char, index) => {
            prompt += `Character ${index + 1} is a ${char.age}-year-old ${char.race} ${char.gender}, with ${char.hairstyle} and wearing ${char.outfit}. Their voice is ${char.voice}. Description: ${char.description}. `;
        });

        if (dialogues.length > 0) {
            prompt += 'Dialogue: ';
            dialogues.forEach((dialogue) => {
                const character = characters.find(c => c.id === dialogue.characterId);
                if (character) {
                    const characterName = `${character.race} ${character.gender}`;
                    prompt += `${characterName} says: "${dialogue.line}". `;
                }
            });
        }
        return prompt.trim();
    }, [characters, dialogues, environment]);
    
    useEffect(() => {
        const basePrompt = buildBasePrompt();
        setEnglishPrompt(basePrompt);
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [characters, dialogues, environment]);

    useEffect(() => {
        const fetchGeneratedPrompts = async () => {
            if (!englishPrompt) return;

            setIsLoading(true);
            setError(null);
            try {
                const result = await generatePrompts(englishPrompt);
                setIndonesianPrompt(result.indonesian);
                setJsonPrompt(result.json);
            } catch (err) {
                console.error("Gemini API error:", err);
                setError('Failed to generate prompts. Please check your API key and try again.');
                setIndonesianPrompt('');
                setJsonPrompt('');
            } finally {
                setIsLoading(false);
            }
        };

        fetchGeneratedPrompts();
    }, [debouncedCharacters, debouncedDialogues, debouncedEnvironment, englishPrompt]);


    const handleAddCharacter = () => {
        const newId = uuidv4();
        setCharacters([...characters, { id: newId, race: 'American', gender: 'Male', age: '30', outfit: 'Casual jeans and t-shirt', hairstyle: 'Short brown hair', voice: 'Deep', description: 'A curious tourist' }]);
    };

    const handleUpdateCharacter = (id: string, updatedCharacter: Character) => {
        setCharacters(characters.map(char => char.id === id ? updatedCharacter : char));
    };

    const handleDeleteCharacter = (id: string) => {
        setCharacters(characters.filter(char => char.id !== id));
        setDialogues(dialogues.filter(dialogue => dialogue.characterId !== id));
    };

    const handleAddDialogue = () => {
        if (characters.length > 0) {
            setDialogues([...dialogues, { id: uuidv4(), characterId: characters[0].id, line: '' }]);
        }
    };

    const handleUpdateDialogue = (id: string, updatedDialogue: Dialogue) => {
        setDialogues(dialogues.map(d => d.id === id ? updatedDialogue : d));
    };

    const handleDeleteDialogue = (id: string) => {
        setDialogues(dialogues.filter(d => d.id !== id));
    };

    return (
        <div className="min-h-screen bg-gray-900 text-white font-sans p-4 sm:p-6 lg:p-8">
            <div className="max-w-screen-2xl mx-auto">
                <header className="text-center mb-10">
                    <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-indigo-600">
                        VEO Prompt Architect
                    </h1>
                    <p className="mt-2 text-lg text-gray-400 max-w-2xl mx-auto">
                        Craft your perfect text-to-video prompt with granular control over every detail.
                    </p>
                </header>

                <main className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Input Section */}
                    <div className="flex flex-col gap-8">
                        {/* Characters Section */}
                        <section className="bg-gray-800/50 p-6 rounded-2xl border border-gray-700">
                            <div className="flex justify-between items-center mb-4">
                                <h2 className="text-2xl font-bold text-gray-100">Characters</h2>
                                <button onClick={handleAddCharacter} className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded-lg transition-transform transform hover:scale-105">
                                    <PlusIcon /> Add
                                </button>
                            </div>
                            <div className="flex flex-col gap-6">
                                {characters.map((char, index) => (
                                    <CharacterCard key={char.id} character={char} index={index} onUpdate={handleUpdateCharacter} onDelete={handleDeleteCharacter} />
                                ))}
                            </div>
                        </section>

                        {/* Dialogues Section */}
                        <section className="bg-gray-800/50 p-6 rounded-2xl border border-gray-700">
                            <div className="flex justify-between items-center mb-4">
                                <h2 className="text-2xl font-bold text-gray-100">Dialogue</h2>
                                <button onClick={handleAddDialogue} disabled={characters.length === 0} className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded-lg transition-transform transform hover:scale-105 disabled:bg-gray-600 disabled:cursor-not-allowed disabled:transform-none">
                                    <PlusIcon /> Add
                                </button>
                            </div>
                            <div className="flex flex-col gap-4">
                                {dialogues.map((dialogue) => (
                                    <DialogueItem key={dialogue.id} dialogue={dialogue} characters={characters} onUpdate={handleUpdateDialogue} onDelete={handleDeleteDialogue} />
                                ))}
                            </div>
                        </section>

                        {/* Environment Section */}
                        <EnvironmentPanel settings={environment} onUpdate={setEnvironment} />
                    </div>

                    {/* Output Section */}
                    <OutputPanel
                        englishPrompt={englishPrompt}
                        indonesianPrompt={indonesianPrompt}
                        jsonPrompt={jsonPrompt}
                        isLoading={isLoading}
                        error={error}
                    />
                </main>
            </div>
        </div>
    );
};

// This is a placeholder for a real UUID library, but works for this context.
const v4 = () => {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        var r = Math.random() * 16 | 0, v = c == 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
};


export default App;
