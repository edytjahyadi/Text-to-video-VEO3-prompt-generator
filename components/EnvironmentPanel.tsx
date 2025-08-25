
import React from 'react';
import type { EnvironmentSettings } from '../types';
import { LIGHTING_OPTIONS, CAMERA_ANGLES, SHOT_TYPES, STYLES } from '../constants';

interface EnvironmentPanelProps {
    settings: EnvironmentSettings;
    onUpdate: (settings: EnvironmentSettings) => void;
}

export const EnvironmentPanel: React.FC<EnvironmentPanelProps> = ({ settings, onUpdate }) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        onUpdate({ ...settings, [e.target.name]: e.target.value });
    };

    return (
        <section className="bg-gray-800/50 p-6 rounded-2xl border border-gray-700">
            <h2 className="text-2xl font-bold text-gray-100 mb-4">Environment & Camera</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                    <label htmlFor="setting" className="block text-sm font-medium text-gray-300 mb-1">Environment / Setting</label>
                    <input type="text" id="setting" name="setting" value={settings.setting} onChange={handleChange} className="w-full bg-gray-800 border border-gray-600 rounded-md py-2 px-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
                </div>
                <div>
                    <label htmlFor="lighting" className="block text-sm font-medium text-gray-300 mb-1">Lighting</label>
                    <select id="lighting" name="lighting" value={settings.lighting} onChange={handleChange} className="w-full bg-gray-800 border border-gray-600 rounded-md py-2 px-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500">
                        {LIGHTING_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                    </select>
                </div>
                <div>
                    <label htmlFor="cameraAngle" className="block text-sm font-medium text-gray-300 mb-1">Camera Angle</label>
                    <select id="cameraAngle" name="cameraAngle" value={settings.cameraAngle} onChange={handleChange} className="w-full bg-gray-800 border border-gray-600 rounded-md py-2 px-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500">
                        {CAMERA_ANGLES.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                    </select>
                </div>
                <div>
                    <label htmlFor="shotType" className="block text-sm font-medium text-gray-300 mb-1">Shot Type / Movement</label>
                    <select id="shotType" name="shotType" value={settings.shotType} onChange={handleChange} className="w-full bg-gray-800 border border-gray-600 rounded-md py-2 px-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500">
                        {SHOT_TYPES.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                    </select>
                </div>
                <div>
                    <label htmlFor="style" className="block text-sm font-medium text-gray-300 mb-1">Aesthetic Style</label>
                    <select id="style" name="style" value={settings.style} onChange={handleChange} className="w-full bg-gray-800 border border-gray-600 rounded-md py-2 px-3 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500">
                        {STYLES.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                    </select>
                </div>
            </div>
        </section>
    );
};
