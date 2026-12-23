// ============================================================
// 站点配置：联系方式、币种都在这里改。商品在 pieces.ts。网站只用英文。
// ============================================================

/** 留空 = 网站上不显示这一项。上线前至少填一个，不然客人没法发询价。 */
export const CONTACT = {
  whatsapp: '',  // 例如 '+64 21 000 0000'
  email: '',     // 例如 'hello@tulae.com'
  instagram: '', // 例如 '@tulae'
};

/** pieces.ts 里 price 只写数字，页面会加上这个。 */
export const CURRENCY = 'NZ$';

export const whatsappUrl = (text: string) => `https://wa.me/${CONTACT.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;
export const emailUrl = (text: string) => `mailto:${CONTACT.email}?subject=${encodeURIComponent('TULAE enquiry')}&body=${encodeURIComponent(text)}`;
export const instagramUrl = () => `https://www.instagram.com/${CONTACT.instagram.replace(/^@/, '')}`;
export const canContact = () => Boolean(CONTACT.whatsapp || CONTACT.email);

export const NAV = [
  { to: '/new-in', label: 'New In' },
  { to: '/coloured-gemstones', label: 'Coloured Gemstones' },
  { to: '/lab-grown-diamonds', label: 'Lab-Grown Diamonds' },
  { to: '/collections', label: 'Collections' },
  { to: '/our-approach', label: 'Our Approach' },
];
