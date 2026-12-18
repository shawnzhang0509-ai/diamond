// ============================================================
// 站点内容配置 —— 改联系方式、文案只需要动这一个文件
// 每个字段 zh = 中文, en = English。商品在 jewelry.ts。
// ============================================================

export const BRAND = {
  name: 'TULAE',
  slogan: 'COLOUR, MADE WEARABLE',
  tagline: { zh: '培育彩宝，触手可及的璀璨', en: 'Brilliance, beautifully within reach.' },
};

// ↓↓↓ 联系方式：上线前把占位内容替换成真实信息 ↓↓↓
export const CONTACT = {
  wechat: 'your-wechat-id',      // 微信号
  whatsapp: '+86 138-0000-0000', // WhatsApp / 电话
  email: 'hello@example.com',    // 邮箱
  note: {
    zh: '每一款都可询价、看实拍视频；戒指可定制圈号，材质可在银、18K 金、铂金之间升级。',
    en: 'Ask for a price or a live video of any piece. Rings come in your size; metals can be upgraded to 18K gold or platinum.',
  },
};
