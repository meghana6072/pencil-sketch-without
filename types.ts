
export interface SketchStyle {
    id: string;
    name: string;
    prompt: string;
}

export interface GeneratedSketch {
    id: string;
    styleName: string;
    imageUrl: string | null;
    status: 'loading' | 'completed' | 'failed';
}
