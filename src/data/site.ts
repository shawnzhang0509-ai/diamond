// ============================================================
// 站点内容配置 —— 改联系方式、文案只需要动这一个文件
// 网站只用英文（合伙人 12-19：「中文真的好丑」）。商品在 jewelry.ts。
// ============================================================

export const BRAND = {
  name: 'TULAE',
  tagline: 'Lab-grown coloured gemstones, set by hand.',
};

// ↓↓↓ 联系方式：上线前把占位内容替换成真实信息 ↓↓↓
export const CONTACT = {
  whatsapp: '+86 138-0000-0000', // WhatsApp / 电话
  email: 'hello@example.com',    // 邮箱
  instagram: '@tulae',           // Instagram
};

/** 首屏和各段用的图（都在 public/media/jewelry，挑没有别家品牌 logo 的）。 */
export const PHOTOS = {
  hero: '/media/jewelry/c38-1.jpg',
  heroSmall: '/media/jewelry/c47-1.jpg',
  story: '/media/jewelry/c45-1.jpg',
  stones: {
    ruby: '/media/jewelry/c34-1.jpg',
    sapphire: '/media/jewelry/c42-1.jpg',
    emerald: '/media/jewelry/c38-2.jpg',
    paraiba: '/media/jewelry/c46-1.jpg',
    diamond: '/media/jewelry/w04-1.jpg',
  },
};
