# TULAE

Lab-grown gemstones and diamonds. React + TypeScript + Vite + Tailwind, on Vercel (`main` = live).

```
npm install
npm run dev      # http://localhost:5173
npm run build
```

## 改内容（只改这几个文件）

| 想改什么 | 文件 |
|---|---|
| WhatsApp、邮箱、Instagram（留空 = 不显示） | `src/data/site.ts` |
| 货币 | `src/data/site.ts` 的 `CURRENCY` |
| 商品：名字、材料、克重、一句推荐语 | `src/data/pieces.ts` |
| 价格：在 `options` 里加 `price: 480` | `src/data/pieces.ts` |
| 售罄：在 `options` 里加 `stock: 0` | `src/data/pieces.ts` |
| 上架 / 先不显示：`status: 'launch'` / `'later'` | `src/data/pieces.ts` |
| 专题（Collections） | `src/data/edits.ts` |
| 保养说明 | `src/data/care.ts` |

- 没填价格的款显示 “Price on request”，购物袋当询价单用；填了价格，按钮、筛选、排序自动出现。
- 商品图：`public/media/pieces/<编号>-1.webp`（1000×1250）和 `<编号>-1-s.webp`（500×625），第 1 张是列表图。
- 这个仓库是公开的：不要放进货价、供应商资料、客户资料或密钥。

## 写文案时不说

handmade by us、our original designs、certified、ethical、sustainable、investment grade；没确认的材料写 “confirmed before you order”。

## 推广链接

`?r=码` 记 30 天，点开时告诉 brain 一次：`src/lib/promo.ts`。
