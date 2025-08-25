
import React, { useState } from 'react';
import { CopyIcon } from './icons/CopyIcon';

interface OutputPanelProps {
    englishPrompt: string;
    indonesianPrompt: string;
    jsonPrompt: string;
    isLoading: boolean;
    error: string | null;
}

const OutputBox: React.FC<{ title: string; content: string; language?: string; isLoading?: boolean; isError?: boolean }> = ({ title, content, language, isLoading, isError }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(content);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-2">
                <h3 className="text-lg font-semibold text-gray-200">{title}</h3>
                <button onClick={handleCopy} className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors disabled:opacity-50" disabled={!content || isLoading || isError}>
                    {copied ? 'Copied!' : <CopyIcon />}
                    {copied ? '' : 'Copy'}
                </button>
            </div>
            <pre className={`w-full p-4 rounded-lg bg-gray-900 border border-gray-700 text-gray-300 text-sm whitespace-pre-wrap break-words min-h-[120px] transition-opacity duration-300 ${isLoading ? 'opacity-50 animate-pulse' : 'opacity-100'}`}>
                <code>
                    {isLoading ? 'Generating...' : isError ? content : language ? content : JSON.stringify(JSON.parse(content || '{}'), null, 2)}
                </code>
            </pre>
        </div>
    );
}


export const OutputPanel: React.FC<OutputPanelProps> = ({ englishPrompt, indonesianPrompt, jsonPrompt, isLoading, error }) => {
    return (
        <aside className="bg-gray-800/50 p-6 rounded-2xl border border-gray-700 flex flex-col gap-6 lg:sticky lg:top-8 h-max">
            <h2 className="text-2xl font-bold text-gray-100">Generated Prompts</h2>
            {error && <div className="p-4 bg-red-900/50 text-red-300 border border-red-700 rounded-lg">{error}</div>}
            
            <OutputBox 
                title="English Prompt" 
                content={englishPrompt}
                language="en-US"
            />
            <OutputBox 
                title="Indonesian Prompt" 
                content={error ? "Generation failed." : indonesianPrompt} 
                language="id-ID"
                isLoading={isLoading}
                isError={!!error}
            />
            <OutputBox 
                title="JSON Structure" 
                content={error ? "{}" : jsonPrompt} 
                isLoading={isLoading}
                isError={!!error}
            />
        </aside>
    );
};
