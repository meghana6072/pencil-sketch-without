
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { SketchGallery } from './components/SketchGallery';
import { generateSketch } from './services/geminiService';
import { SKETCH_STYLES } from './constants';
import type { SketchStyle, GeneratedSketch } from './types';
import { fileToBase64 } from './utils/fileUtils';

const App: React.FC = () => {
    const [originalImage, setOriginalImage] = useState<File | null>(null);
    const [originalImageUrl, setOriginalImageUrl] = useState<string | null>(null);
    const [generatedSketches, setGeneratedSketches] = useState<GeneratedSketch[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleImageUpload = (file: File) => {
        setOriginalImage(file);
        setOriginalImageUrl(URL.createObjectURL(file));
        setGeneratedSketches([]); // Reset sketches when a new image is uploaded
        setError(null);
    };

    const handleGenerateSketches = useCallback(async () => {
        if (!originalImage) return;

        setIsLoading(true);
        setError(null);

        const initialSketches: GeneratedSketch[] = SKETCH_STYLES.map(style => ({
            id: style.id,
            styleName: style.name,
            imageUrl: null,
            status: 'loading'
        }));
        setGeneratedSketches(initialSketches);

        try {
            const { base64, mimeType } = await fileToBase64(originalImage);

            SKETCH_STYLES.forEach(style => {
                generateSketch(base64, mimeType, style.prompt)
                    .then(sketchUrl => {
                        setGeneratedSketches(prevSketches =>
                            prevSketches.map(s =>
                                s.id === style.id ? { ...s, imageUrl: sketchUrl, status: 'completed' } : s
                            )
                        );
                    })
                    .catch(err => {
                        console.error(`Error generating sketch for ${style.name}:`, err);
                        setGeneratedSketches(prevSketches =>
                            prevSketches.map(s =>
                                s.id === style.id ? { ...s, status: 'failed' } : s
                            )
                        );
                        setError(`Failed to generate one or more sketches. Please try again.`);
                    });
            });

        } catch (err) {
            console.error("Error during sketch generation process:", err);
            setError('An unexpected error occurred. Please check the console and try again.');
            setGeneratedSketches([]); // Clear sketches on major failure
        } finally {
            // Note: We don't set isLoading to false here because it's managed by individual sketch statuses.
            // A final check can be added if a global "all done" state is needed.
        }
    }, [originalImage]);


    return (
        <div className="min-h-screen bg-gray-100 font-sans antialiased">
            <Header />
            <main className="container mx-auto p-4 md:p-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    <div className="lg:col-span-4 xl:col-span-3">
                        <div className="bg-white rounded-xl shadow-lg p-6 sticky top-8">
                            <h2 className="text-xl font-bold text-gray-800 mb-4">Controls</h2>
                            <ImageUploader onImageUpload={handleImageUpload} imageUrl={originalImageUrl} />
                            <button
                                onClick={handleGenerateSketches}
                                disabled={!originalImage || isLoading}
                                className="w-full mt-4 bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-300 transition-all duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center"
                            >
                                {isLoading ? (
                                    <>
                                       <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Generating...
                                    </>
                                ) : (
                                    'Generate Sketches'
                                )}
                            </button>
                            {error && <p className="text-red-500 text-sm mt-4">{error}</p>}
                        </div>
                    </div>
                    <div className="lg:col-span-8 xl:col-span-9">
                        <SketchGallery sketches={generatedSketches} />
                    </div>
                </div>
            </main>
        </div>
    );
};

export default App;
