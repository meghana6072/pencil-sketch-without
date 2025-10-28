
import type { SketchStyle } from './types';

export const SKETCH_STYLES: SketchStyle[] = [
    {
        id: 'graphite',
        name: 'Classic Graphite',
        prompt: 'Convert this image into a classic, detailed graphite pencil sketch. Emphasize fine lines, realistic shading, and a clean, artistic look.'
    },
    {
        id: 'charcoal',
        name: 'Charcoal Sketch',
        prompt: 'Transform this image into a dramatic charcoal sketch. Use bold, expressive strokes, deep blacks, and a smudged, textured appearance.'
    },
    {
        id: 'colored_pencil',
        name: 'Colored Pencil Art',
        prompt: 'Recreate this image as a vibrant colored pencil drawing. Emphasize rich, layered colors, visible pencil strokes, and a waxy, textured finish.'
    },
    {
        id: 'hatching',
        name: 'Hatching Sketch',
        prompt: 'Redraw this image in a cross-hatching pencil sketch style. Use intersecting parallel lines to create tone, form, and texture. Keep it monochrome.'
    }
];
