import type { Gem, Metal } from './pieces';

export const GEM_CARE: Record<Gem, { name: string; text: string }> = {
  ruby: { name: 'Ruby', text: 'Hard and good for regular wear. Wash in warm water with a little mild soap, using a soft brush behind the stone.' },
  sapphire: { name: 'Sapphire', text: 'Hard and good for regular wear. Wash in warm water with a little mild soap, using a soft brush behind the stone.' },
  emerald: { name: 'Emerald', text: 'Softer than ruby or sapphire, and it can chip on a knock. Wipe with a soft damp cloth. Keep it away from ultrasonic and steam cleaners, hot water and strong cleaning products.' },
  diamond: { name: 'Diamond', text: 'Very hard, but it can still chip on a sharp knock, and it holds on to hand cream. Wash in warm water with a little mild soap and a soft brush.' },
};

export const METAL_CARE: Record<Metal, { name: string; text: string }> = {
  s925: { name: 'Sterling silver (S925)', text: 'It can darken with air and moisture. Keep it dry, in a closed pouch or box, and use a silver polishing cloth when it needs it.' },
  '18kw': { name: '18K white gold', text: 'White gold is often finished with a thin white plating, which can wear over the years and be renewed by a jeweller.' },
  '18ky': { name: '18K yellow gold', text: 'It keeps its colour. Fine scratches are normal and can be polished out by a jeweller.' },
  pt950: { name: 'Platinum 950', text: 'It keeps its white colour and slowly takes on a soft, satin surface. A jeweller can polish it back if you prefer a shine.' },
};
