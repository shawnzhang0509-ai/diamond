// ============================================================
// 商品。编号 = 选品表的行号（c26 = 第 26 行；w = 白钻，c = 彩宝）。
//
//   上架 / 下架   status: 'launch' 上架，'later' 先不显示
//   售价          options 里加 price: 499（只写数字）。不写 = 「Price on request」
//   现货          options 里加 stock: 0 就是售罄；不写 = 要询问
//
// 进货价绝对不要写在这里：这个仓库是公开的。
// 蓝绿色那几款（c28 c39 c40 c46 c47 c49）先不放：矿物和名称还没核实。
// ============================================================

export type Kind = 'earrings' | 'necklaces' | 'rings' | 'bracelets';
export type Gem = 'sapphire' | 'ruby' | 'emerald' | 'diamond';
export type Colour = 'blue' | 'green' | 'red' | 'white';
export type Metal = 's925' | '18kw' | '18ky' | 'pt950';
export type Edit = 'colour' | 'diamond' | 'occasion';

export type Option = {
  metal: Metal;
  main: string | null;   // 主石重（工厂标的）
  accent: string | null; // 配石重
  weight: string;        // 金属重
  price?: number;
  stock?: number;
};

export type Photo = { src: string; alt: string };

export type Piece = {
  id: string;
  slug: string;
  name: string;
  kind: Kind;
  gem: Gem;
  colour: Colour;
  cut: string;
  status: 'launch' | 'later';
  edits: Edit[];
  why: string;
  photos: Photo[];
  options: Option[];
};

export const KINDS: Record<Kind, string> = { earrings: 'Earrings', necklaces: 'Necklaces', rings: 'Rings', bracelets: 'Bracelets' };
export const GEMS: Record<Gem, string> = { sapphire: 'Sapphire', ruby: 'Ruby', emerald: 'Emerald', diamond: 'Diamond' };
export const COLOURS: Record<Colour, { name: string; dot: string }> = {
  blue: { name: 'Blue', dot: '#1D3A9E' },
  green: { name: 'Green', dot: '#0E7A4B' },
  red: { name: 'Pink & Red', dot: '#B3123A' },
  white: { name: 'White', dot: '#F2F2F2' },
};
export const METALS: Record<Metal, { name: string; short: string; dot: string }> = {
  s925: { name: 'Sterling Silver (S925)', short: 'Sterling Silver', dot: '#D9DADC' },
  '18kw': { name: '18K White Gold', short: '18K White Gold', dot: '#E6E3DC' },
  '18ky': { name: '18K Yellow Gold', short: '18K Yellow Gold', dot: '#DDB55F' },
  pt950: { name: 'Platinum 950', short: 'Platinum 950', dot: '#C9CDD2' },
};

/** 新西兰 / 英国 / 澳洲字母戒围，内径和内周长（毫米） */
export const RING_SIZES = [
  { size: 'J', across: 15.5, around: 48.7 },
  { size: 'K', across: 15.9, around: 50.0 },
  { size: 'L', across: 16.3, around: 51.2 },
  { size: 'M', across: 16.7, around: 52.5 },
  { size: 'N', across: 17.1, around: 53.8 },
  { size: 'O', across: 17.5, around: 55.1 },
  { size: 'P', across: 17.9, around: 56.3 },
  { size: 'Q', across: 18.3, around: 57.6 },
];

/** 图片：public/media/pieces/<编号>-<序号>.webp（1000×1250）和 -s.webp（500×625） */
const photos = (id: string, ...alts: string[]): Photo[] => alts.map((alt, i) => ({ src: `/media/pieces/${id}-${i + 1}`, alt }));

const ALL: Piece[] = [
  // ---------- 彩宝 ----------
  { // 祖母绿椭圆围镶戒指
    id: 'c26', slug: 'emerald-oval-halo-ring', name: 'Emerald Oval Halo Ring', kind: 'rings', gem: 'emerald', colour: 'green', cut: 'Oval',
    status: 'launch', edits: ['colour', 'occasion'],
    why: 'A soft oval, a fine pale halo and a stone-set band. The green reads first; the sparkle stays in the background.',
    photos: photos('c26', 'Emerald oval halo ring on white paper', 'The ring in a curved paper setting', 'The ring photographed in side light', 'Close view of the oval emerald and its halo'),
    options: [{ metal: 's925', main: '1.11 ct', accent: '0.68 ct', weight: '2.832 g' }],
  },
  { // 蓝宝围镶耳钉
    id: 'c27', slug: 'sapphire-oval-halo-studs', name: 'Sapphire Oval Halo Studs', kind: 'earrings', gem: 'sapphire', colour: 'blue', cut: 'Oval',
    status: 'launch', edits: ['colour', 'occasion'],
    why: 'Deep blue, held close to the ear. The oval keeps it gentler than a round stud, and it sits well with denim or black.',
    photos: photos('c27', 'One sapphire oval halo stud on white paper', 'The stud in a curved paper setting', 'The pair of studs, front and back', 'Close view of the oval sapphire'),
    options: [{ metal: 's925', main: '2.22 ct', accent: '0.86 ct', weight: '1.688 g' }],
  },
  { // 蓝宝椭圆围镶手链
    id: 'c30', slug: 'sapphire-oval-halo-bracelet', name: 'Sapphire Oval Halo Bracelet', kind: 'bracelets', gem: 'sapphire', colour: 'blue', cut: 'Oval',
    status: 'launch', edits: ['colour'],
    why: 'One point of blue on a fine chain, small enough to wear beside a watch.',
    photos: photos('c30', 'Sapphire oval halo bracelet on white paper', 'The bracelet laid out in full', 'The bracelet worn on the wrist', 'Close view of the oval sapphire and its halo'),
    options: [{ metal: 's925', main: '1.01 ct', accent: '0.31 ct', weight: '2.05 g' }],
  },
  { // 红宝椭圆围镶手链
    id: 'c31', slug: 'ruby-oval-halo-bracelet', name: 'Ruby Oval Halo Bracelet', kind: 'bracelets', gem: 'ruby', colour: 'red', cut: 'Oval',
    status: 'later', edits: ['colour'],
    why: 'One point of red on a fine chain, small enough to wear beside a watch.',
    photos: photos('c31', 'Ruby oval halo bracelet on white paper', 'The bracelet worn on the wrist'),
    options: [{ metal: 's925', main: '1.01 ct', accent: '0.31 ct', weight: '2.05 g' }],
  },
  { // 蓝宝水滴围镶耳钉
    id: 'c32', slug: 'sapphire-pear-halo-studs', name: 'Sapphire Pear Halo Studs', kind: 'earrings', gem: 'sapphire', colour: 'blue', cut: 'Pear',
    status: 'later', edits: ['colour'],
    why: 'A pear gives a small stud some movement, and the pale halo keeps the blue clear.',
    photos: photos('c32', 'Sapphire pear halo studs on white paper', 'The studs photographed on dark fabric', 'One stud worn'),
    options: [{ metal: 's925', main: '1.12 ct', accent: '0.42 ct', weight: '1.05 g' }],
  },
  { // 红宝水滴围镶耳钉
    id: 'c33', slug: 'ruby-pear-halo-studs', name: 'Ruby Pear Halo Studs', kind: 'earrings', gem: 'ruby', colour: 'red', cut: 'Pear',
    status: 'launch', edits: ['colour'],
    why: 'A pear gives a small stud some movement, and the pale halo keeps the red clear.',
    photos: photos('c33', 'Ruby pear halo studs on white paper', 'The pair photographed on grey fabric', 'One stud from the front, one from the side', 'Close view of the pear-cut ruby'),
    options: [{ metal: 's925', main: '1.12 ct', accent: '0.42 ct', weight: '1.05 g' }],
  },
  { // 红宝枕形四爪耳钉
    id: 'c34', slug: 'ruby-cushion-studs', name: 'Ruby Cushion Studs', kind: 'earrings', gem: 'ruby', colour: 'red', cut: 'Cushion',
    status: 'later', edits: ['colour'],
    why: 'No halo and four plain prongs, so nothing competes with the red.',
    photos: photos('c34', 'Ruby cushion studs on white paper', 'The studs in warm light', 'One stud worn'),
    options: [
      { metal: 's925', main: '1.5 ct', accent: null, weight: '0.6 g' },
      { metal: 'pt950', main: '2.58 ct', accent: null, weight: '1.47 g' },
    ],
  },
  { // 红宝太阳花项链
    id: 'c36', slug: 'ruby-sunflower-necklace', name: 'Ruby Sunflower Necklace', kind: 'necklaces', gem: 'ruby', colour: 'red', cut: 'Oval',
    status: 'launch', edits: ['colour', 'occasion'],
    why: 'Round stones set like petals around an oval ruby. It is the most graphic piece in the edit, and it holds its own over a plain shirt.',
    photos: photos('c36', 'Ruby sunflower necklace on white paper', 'The necklace photographed in low sun', 'The necklace worn with a black blazer', 'Close view of the oval ruby and its petals'),
    options: [{ metal: 's925', main: '0.99 ct', accent: '0.43 ct', weight: '2.85 g' }],
  },
  { // 红宝水滴围镶项链
    id: 'c37', slug: 'ruby-pear-halo-pendant', name: 'Ruby Pear Halo Pendant', kind: 'necklaces', gem: 'ruby', colour: 'red', cut: 'Pear',
    status: 'launch', edits: ['colour', 'occasion'],
    why: 'The pear hangs point up, so the weight of the colour falls where it should. A neat length for an open neckline.',
    photos: photos('c37', 'Ruby pear halo pendant on white paper', 'The pendant and its chain on black fabric', 'The pendant worn at an open neckline', 'Close view of the pear-cut ruby'),
    options: [{ metal: 's925', main: '1.12 ct', accent: '0.59 ct', weight: '3.85 g' }],
  },
  { // 祖母绿椭圆花簇戒指
    id: 'c38', slug: 'emerald-oval-cluster-ring', name: 'Emerald Oval Cluster Ring', kind: 'rings', gem: 'emerald', colour: 'green', cut: 'Oval',
    status: 'launch', edits: ['colour', 'occasion'],
    why: 'Small clusters lean in from each side and give the oval a slight turn. It looks different from every angle.',
    photos: photos('c38', 'Emerald oval cluster ring on white paper', 'The ring photographed on glass with green leaves', 'The ring worn in the evening', 'Close view of the oval emerald and side clusters'),
    options: [{ metal: 's925', main: '1.16 ct', accent: '0.29 ct', weight: '2.5 g' }],
  },
  { // 铂金红宝椭圆太阳花戒指
    id: 'c41', slug: 'ruby-sunflower-ring', name: 'Ruby Sunflower Ring', kind: 'rings', gem: 'ruby', colour: 'red', cut: 'Oval',
    status: 'launch', edits: ['colour', 'occasion'],
    why: 'A bright oval, a ring of small petals and a plain platinum band that lets the top do the talking.',
    photos: photos('c41', 'Ruby sunflower ring on white paper', 'The ring in a curved paper setting', 'The ring photographed in side light', 'Close view of the oval ruby and its petals'),
    options: [{ metal: 'pt950', main: '1.08 ct', accent: '0.22 ct', weight: '3.87 g' }],
  },
  { // 铂金蓝宝太阳花耳钉
    id: 'c42', slug: 'sapphire-sunflower-studs', name: 'Sapphire Sunflower Studs', kind: 'earrings', gem: 'sapphire', colour: 'blue', cut: 'Oval',
    status: 'launch', edits: ['colour', 'occasion'],
    why: 'The petals open the shape out, so the blue has room. Two sizes: one for every day, one that is meant to be seen.',
    photos: photos('c42', 'Sapphire sunflower studs on white paper', 'The pair photographed on black fabric', 'One stud worn, one held beside it', 'Close view of the oval sapphire and its petals'),
    options: [
      { metal: 'pt950', main: '1.16 ct', accent: '0.54 ct', weight: '2.05 g' },
      { metal: 'pt950', main: '2.22 ct', accent: '0.98 ct', weight: '3.11 g' },
    ],
  },
  { // 铂金祖母绿梯方围镶耳钉
    id: 'c44', slug: 'emerald-step-cut-halo-studs', name: 'Emerald Step-Cut Halo Studs', kind: 'earrings', gem: 'emerald', colour: 'green', cut: 'Step cut',
    status: 'launch', edits: ['colour', 'occasion'],
    why: 'Clean steps in the stone, and slim baguettes along the sides that repeat them. Architectural, but still small.',
    photos: photos('c44', 'Emerald step-cut halo studs on white paper', 'The pair photographed on grey fabric', 'One stud worn', 'Close view of the step-cut emerald and baguette halo'),
    options: [{ metal: 'pt950', main: '1.78 ct', accent: '0.72 ct', weight: '2.71 g' }],
  },
  { // 蓝宝椭圆围镶戒指
    id: 'c45', slug: 'sapphire-oval-halo-ring', name: 'Sapphire Oval Halo Ring', kind: 'rings', gem: 'sapphire', colour: 'blue', cut: 'Oval',
    status: 'later', edits: ['colour'],
    why: 'A small, deep blue oval with one fine halo. It stacks without fuss.',
    photos: photos('c45', 'Sapphire oval halo ring'),
    options: [{ metal: '18kw', main: '0.61 ct', accent: '0.25 ct', weight: '1.62 g' }],
  },
  { // 铂金红宝双层围镶耳钉
    id: 'c48', slug: 'ruby-double-halo-studs', name: 'Ruby Double-Halo Studs', kind: 'earrings', gem: 'ruby', colour: 'red', cut: 'Oval',
    status: 'later', edits: ['colour', 'occasion'],
    why: 'Two rows of pale stones around a tilted oval. This is the pair for an evening.',
    photos: photos('c48', 'Ruby double-halo studs on white paper', 'The studs photographed close up', 'One stud worn'),
    options: [{ metal: 'pt950', main: '2.1 ct', accent: '0.86 ct', weight: '2.67 g' }],
  },
  { // 18K 黄金祖母绿包镶耳钉
    id: 'c50', slug: 'emerald-bezel-studs', name: 'Emerald Bezel Studs', kind: 'earrings', gem: 'emerald', colour: 'green', cut: 'Emerald cut',
    status: 'launch', edits: ['colour'],
    why: 'One clean line of yellow gold around a step-cut green. No halo, nothing extra.',
    photos: photos('c50', 'Emerald bezel studs in yellow gold on white paper', 'The pair photographed in daylight', 'One stud worn', 'Close view of the emerald cut and gold bezel'),
    options: [{ metal: '18ky', main: '1.8 ct', accent: null, weight: '1.63 g' }],
  },
  { // 蓝宝水滴羽毛项链
    id: 'c51', slug: 'sapphire-feather-necklace', name: 'Sapphire Feather Necklace', kind: 'necklaces', gem: 'sapphire', colour: 'blue', cut: 'Pear',
    status: 'launch', edits: ['colour', 'occasion'],
    why: 'The setting is the drawing and the sapphire is the full stop. We like how loose the lines are for something this small.',
    photos: photos('c51', 'Sapphire feather necklace on white paper', 'The necklace photographed on black fabric', 'The necklace worn with a black jacket', 'Close view of the feather and pear-cut sapphire'),
    options: [{ metal: '18kw', main: '0.28 ct', accent: '0.2 ct', weight: '1.95 g' }],
  },
  // ---------- 白钻 ----------
  { // 马眼拼圆四叶耳钉
    id: 'w02', slug: 'marquise-and-round-petal-studs', name: 'Marquise & Round Petal Studs', kind: 'earrings', gem: 'diamond', colour: 'white', cut: 'Marquise and round',
    status: 'launch', edits: ['diamond'],
    why: 'Two cuts, four petals. It has more character than a round stud and takes up no more room.',
    photos: photos('w02', 'Marquise and round petal studs on white paper', 'The pair photographed on brown leather', 'One stud worn', 'Close view of the marquise and round stones'),
    options: [{ metal: 's925', main: '0.32 ct', accent: '0.18 ct', weight: '0.58 g' }],
  },
  { // 满钻耳扣
    id: 'w03', slug: 'pave-huggie-earrings', name: 'Pavé Huggie Earrings', kind: 'earrings', gem: 'diamond', colour: 'white', cut: 'Round',
    status: 'later', edits: ['diamond'],
    why: 'Set all the way round, so they catch the light when you turn your head.',
    photos: photos('w03', 'Pavé huggie earrings on white paper', 'The earrings worn'),
    options: [{ metal: 's925', main: null, accent: '2.5 ct', weight: '2.6 g' }],
  },
  { // 太阳花项链
    id: 'w04', slug: 'diamond-sunflower-necklace', name: 'Diamond Sunflower Necklace', kind: 'necklaces', gem: 'diamond', colour: 'white', cut: 'Round',
    status: 'later', edits: ['diamond'],
    why: 'Round stones set like petals. Simple enough for every day.',
    photos: photos('w04', 'Diamond sunflower necklace on white paper', 'The necklace worn'),
    options: [
      { metal: 's925', main: '1.02 ct', accent: '0.96 ct', weight: '3.0 g' },
      { metal: 's925', main: '0.52 ct', accent: '0.68 ct', weight: '2.9 g' },
    ],
  },
  { // 经典六爪戒指
    id: 'w06', slug: 'six-prong-solitaire-ring', name: 'Six-Prong Solitaire Ring', kind: 'rings', gem: 'diamond', colour: 'white', cut: 'Round',
    status: 'later', edits: ['diamond'],
    why: 'One round stone, six prongs, a plain band.',
    photos: photos('w06', 'Six-prong solitaire ring on white paper'),
    options: [{ metal: 's925', main: '1.08 ct', accent: null, weight: '2.2 g' }],
  },
  { // 四爪耳钉
    id: 'w07', slug: 'four-prong-studs', name: 'Four-Prong Studs', kind: 'earrings', gem: 'diamond', colour: 'white', cut: 'Round',
    status: 'later', edits: ['diamond'],
    why: 'The plain round stud, done simply.',
    photos: photos('w07', 'Four-prong round studs on white paper', 'One stud worn'),
    options: [{ metal: 's925', main: '0.51 ct', accent: '0.56 ct', weight: '0.66 g' }],
  },
  { // 泡泡耳钉
    id: 'w08', slug: 'round-bezel-studs', name: 'Round Bezel Studs', kind: 'earrings', gem: 'diamond', colour: 'white', cut: 'Round',
    status: 'later', edits: ['diamond'],
    why: 'A smooth rim of metal instead of prongs, for a softer outline.',
    photos: photos('w08', 'Round bezel studs on white paper', 'The studs photographed close up'),
    options: [
      { metal: 's925', main: '1.04 ct', accent: null, weight: '1.53 g' },
      { metal: '18kw', main: '1.02 ct', accent: null, weight: '1.25 g' },
    ],
  },
  { // 花簇戒指
    id: 'w10', slug: 'round-cluster-ring', name: 'Round Cluster Ring', kind: 'rings', gem: 'diamond', colour: 'white', cut: 'Round',
    status: 'later', edits: ['diamond'],
    why: 'Small clusters on each side widen the centre stone without adding height.',
    photos: photos('w10', 'Round cluster ring on white paper'),
    options: [
      { metal: 's925', main: '1.06 ct', accent: '0.17 ct', weight: '2.22 g' },
      { metal: 's925', main: '2.09 ct', accent: '0.21 ct', weight: '2.52 g' },
    ],
  },
  { // 18K 白金六爪项链
    id: 'w12', slug: 'six-prong-solitaire-necklace', name: 'Six-Prong Solitaire Necklace', kind: 'necklaces', gem: 'diamond', colour: 'white', cut: 'Round',
    status: 'launch', edits: ['diamond'],
    why: 'One round stone and a fine chain. The necklace you put on and forget to take off.',
    photos: photos('w12', 'Six-prong solitaire necklace on white paper', 'The necklace photographed in daylight', 'Both sizes worn together', 'Close view of the round stone and six prongs'),
    options: [
      { metal: '18kw', main: '0.5 ct', accent: null, weight: '1.49 g' },
      { metal: '18kw', main: '1.03 ct', accent: null, weight: '1.79 g' },
    ],
  },
  { // 牛头项链
    id: 'w14', slug: 'four-prong-solitaire-pendant', name: 'Four-Prong Solitaire Pendant', kind: 'necklaces', gem: 'diamond', colour: 'white', cut: 'Round',
    status: 'later', edits: ['diamond'],
    why: 'A single stone between two lines of chain.',
    photos: photos('w14', 'Four-prong solitaire pendant on white paper'),
    options: [
      { metal: '18kw', main: '0.32 ct', accent: null, weight: '1.28 g' },
      { metal: '18kw', main: '0.6 ct', accent: null, weight: '1.41 g' },
    ],
  },
  { // 水滴耳钉
    id: 'w16', slug: 'pear-diamond-studs', name: 'Pear Diamond Studs', kind: 'earrings', gem: 'diamond', colour: 'white', cut: 'Pear',
    status: 'launch', edits: ['diamond', 'occasion'],
    why: 'A quiet change from the round stud: the same simplicity, with a direction to it.',
    photos: photos('w16', 'Pear diamond studs on white paper', 'The pair photographed in soft side light', 'One stud worn', 'Close view of the pear cut'),
    options: [
      { metal: '18kw', main: '0.4 ct', accent: null, weight: '0.46 g' },
      { metal: '18kw', main: '0.6 ct', accent: null, weight: '0.63 g' },
    ],
  },
  { // 泡泡手链
    id: 'w18', slug: 'bezel-solitaire-bracelet', name: 'Bezel Solitaire Bracelet', kind: 'bracelets', gem: 'diamond', colour: 'white', cut: 'Round',
    status: 'launch', edits: ['diamond'],
    why: 'The smooth rim means no prongs on your sleeve. One bright point on the wrist, day or evening.',
    photos: photos('w18', 'Bezel solitaire bracelet on white paper', 'The bracelet photographed on blue leather', 'The bracelet worn on the wrist', 'Close view of the round stone in its bezel'),
    options: [
      // 选品表把重量写在「副石」列，照片上只有这一颗，所以按主石写
      { metal: '18kw', main: '0.53 ct', accent: null, weight: '1.3 g' },
      { metal: '18kw', main: '0.71 ct', accent: null, weight: '1.53 g' },
    ],
  },
  { // 心形手链
    id: 'w20', slug: 'heart-solitaire-bracelet', name: 'Heart Solitaire Bracelet', kind: 'bracelets', gem: 'diamond', colour: 'white', cut: 'Heart',
    status: 'later', edits: ['diamond'],
    why: 'A heart cut on the finest of chains.',
    photos: photos('w20', 'Heart solitaire bracelet on white paper'),
    options: [
      { metal: '18kw', main: '0.36 ct', accent: null, weight: '0.89 g' },
      { metal: '18kw', main: '0.52 ct', accent: null, weight: '1.08 g' },
    ],
  },
  { // 四爪两戴耳钉
    id: 'w22', slug: 'two-way-studs', name: 'Two-Way Studs', kind: 'earrings', gem: 'diamond', colour: 'white', cut: 'Round',
    status: 'later', edits: ['diamond'],
    why: 'Wear the stone alone, or with its halo.',
    photos: photos('w22', 'Two-way studs worn', 'The studs worn with the halo'),
    options: [
      { metal: '18kw', main: '0.4 ct', accent: '0.2 ct', weight: '1.42 g' },
      { metal: '18kw', main: '0.66 ct', accent: '0.22 ct', weight: '1.86 g' },
    ],
  },
  { // 马眼小排戒
    id: 'w24', slug: 'marquise-band', name: 'Marquise Band', kind: 'rings', gem: 'diamond', colour: 'white', cut: 'Marquise',
    status: 'later', edits: ['diamond'],
    why: 'Marquise stones laid end to end. A good second ring.',
    photos: photos('w24', 'Marquise band on white paper'),
    options: [{ metal: '18kw', main: '0.61 ct', accent: '0.15 ct', weight: '1.71 g' }],
  },
];

export const PIECES = ALL.filter((p) => p.status === 'launch');

export const bySlug = (slug?: string) => PIECES.find((p) => p.slug === slug);
export const byId = (id: string) => PIECES.find((p) => p.id === id);
export const pick = (...ids: string[]) => ids.map(byId).filter((p): p is Piece => Boolean(p));

export const gemLine = (p: Piece) => (p.gem === 'diamond' ? 'Lab-grown diamond' : `Lab-grown ${p.gem}`);
export const metalsOf = (p: Piece) => [...new Set(p.options.map((o) => o.metal))];
export const soldOut = (o: Option) => o.stock === 0;
