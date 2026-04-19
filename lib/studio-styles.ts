export interface StudioPreset {
  id: string;
  name: string;
  description: string;
  prompt: string;
  recommendedAspectRatio: string;
  icon: string;
}

export const STUDIO_PRESETS: StudioPreset[] = [
  {
    id: 'double-dhamaka',
    name: 'DOUBLE DHAMAKA',
    description: 'PROFESSIONAL 2-PANE VERTICAL SPLIT. DYNAMIC FRONT & SIDE/BACK VIEWS.',
    prompt: 'High-fashion 2-pane vertical split-view. Left pane: Full-length front walking pose with a confident expression. Right pane: Complementary back-view or secondary side-angle showing the garment drape. Capture a sense of candid movement (anti-statue). Neutral studio background, editorial lighting.',
    recommendedAspectRatio: '4:3',
    icon: 'Columns2'
  },
  {
    id: 'triple-dhamaka',
    name: 'TRIPLE DHAMAKA',
    description: '3-VIEW LAYOUT: LEFT MAIN SHOT WITH TWO STACKED DETAIL VIEWS ON RIGHT. PRO-GRADE COLLAGE.',
    prompt: 'Professional 3-view fashion triptych. Large vertical section on the left displays a dynamic full-body editorial pose. Two smaller stacked sections on the right show a close-up face portrait and a high-macro macro shot of the fabric embroidery. Sharp division borders, balanced composition.',
    recommendedAspectRatio: '16:9',
    icon: 'Columns3'
  },
  {
    id: 'master-3-in-1',
    name: '3-IN-1 MASTER',
    description: 'PREMIUM BOUTIQUE 4-VIEW COLLAGE. FULL VIEW + FACE + BACK + DETAIL.',
    prompt: 'Premium 4-quadrant high-end fashion master collage. Quadrant 1: Dominant editorial masterpiece shot with a candid mid-movement feel. Quadrant 2: Radiant face portrait. Quadrant 3: Regal over-the-shoulder back silhouette. Quadrant 4: Ultra-sharp macro-embroidery detail. Total visual coherence.',
    recommendedAspectRatio: '1:1',
    icon: 'Globe'
  },
  {
    id: 'color-showcase',
    name: 'COLOR VARIETY SHOW',
    description: 'SHOWCASE 3 COLOR VARIATIONS OF THE SAME DRESS IN ONE ENSEMBLE.',
    prompt: 'Editorial ensemble shot featuring three models in a sophisticated triangle formation. Each model wears the exact same dress style but in a different distinct color (e.g. Emerald, Ruby, Sapphire). Models are posed naturally interacting with each other—one forward, two slightly behind. Non-static candid feel.',
    recommendedAspectRatio: '16:9',
    icon: 'Palette'
  },
  {
    id: 'royal-palace',
    name: 'PALACE EDITORIAL',
    description: 'VIBRANT ROYAL SET WITH HERITAGE ARCHES AND GOLDEN LIGHT.',
    prompt: 'Grand editorial photography set against ancient palace architecture with marble arches and royal columns. The model is leaning gracefully against a pillar or walking through a colonnade. Warm atmospheric lighting with long shadows and golden highlights. Elegant movement.',
    recommendedAspectRatio: '3:4',
    icon: 'Home'
  },
  {
    id: 'seated-queen',
    name: 'SEATED MAJESTY',
    description: 'RELAXED YET REGAL SEATED POSES ON LUXURY PROPS.',
    prompt: 'Low-angle editorial shot. The model is seated naturally on a minimalist luxury studio prop or a marble floor. The dress fabric is arranged gracefully to show volume and flow. The model has a confident, relaxed expression. High-fashion lighting shadows.',
    recommendedAspectRatio: '1:1',
    icon: 'User'
  }
];
