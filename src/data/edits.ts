import type { Edit } from './pieces';

export const EDITS: { id: Edit; slug: string; name: string; line: string; art: string }[] = [
  { id: 'colour', slug: 'the-colour-edit', name: 'The Colour Edit', line: 'Ruby, sapphire and emerald, chosen for the colour first.', art: '/media/banner-colour' },
  { id: 'diamond', slug: 'the-diamond-edit', name: 'The Diamond Edit', line: 'Small, clear pieces to wear without thinking about it.', art: '/media/banner-white' },
  { id: 'occasion', slug: 'occasion-pieces', name: 'Occasion Pieces', line: 'For the evenings and the days you will want to remember.', art: '/media/banner-occasion' },
];
