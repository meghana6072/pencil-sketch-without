
import React from 'react';
import type { GeneratedSketch } from '../types';
import { Spinner } from './Spinner';
import { ImageIcon, AlertIcon } from './IconComponents';

interface SketchGalleryProps {
    sketches: GeneratedSketch[];
}

const SketchCard: React.FC<{ sketch: GeneratedSketch }> = ({ sketch }) => {
    return (
        <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
            <div className="h-56 flex items-center justify-center bg-gray-200">
                {sketch.status === 'loading' && <Spinner />}
                {sketch.status === 'failed' && (
                    <div className="text-center text-red-500 p-4">
                        <AlertIcon className="h-12 w-12 mx-auto" />
                        <p className="mt-2 font-semibold">Generation Failed</p>
                    </div>
                )}
                {sketch.status === 'completed' && sketch.imageUrl && (
                    <img src={sketch.imageUrl} alt={sketch.styleName} className="w-full h-full object-cover" />
                )}
            </div>
            <div className="p-4 bg-gray-50">
                <h3 className="font-bold text-gray-800">{sketch.styleName}</h3>
            </div>
        </div>
    );
};


export const SketchGallery: React.FC<SketchGalleryProps> = ({ sketches }) => {
    if (sketches.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-full min-h-[60vh] bg-white rounded-xl shadow-lg p-8 text-center">
                <ImageIcon className="h-24 w-24 text-gray-300 mb-4" />
                <h2 className="text-2xl font-bold text-gray-700">Your Sketches Will Appear Here</h2>
                <p className="text-gray-500 mt-2 max-w-sm">Upload an image and click "Generate Sketches" to see the magic happen!</p>
            </div>
        );
    }
    
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {sketches.map((sketch) => (
                <SketchCard key={sketch.id} sketch={sketch} />
            ))}
        </div>
    );
};
