# 算法训练中心 · 格灵深瞳 — 设计稿还原

由 `untitled.pen` 设计稿（1440 × 3293）还原的可演示前端，技术栈 **Vite + React + 纯 CSS**。

## 运行

```bash
cd web
npm install
npm run dev      # 打开 http://localhost:5174
```

## 适配方案：整体等比缩放 + 文字反向补偿

> 需求：内容占画面 **87.5%**，图片随之缩放，**文字视觉大小不变**。

- 画布固定为设计宽度 **1440px**（`.stage`）。
- `src/hooks/useStageScale.js` 按视口实时计算两个 CSS 变量：
  - `--s = innerWidth * 0.875 / 1440` —— 画布缩放比，使内容视觉宽度 = 视口 87.5%。
  - `--inv = 1 / --s` —— 文字反向补偿系数。
- `.stage` 用 `transform: scale(var(--s))` 整体缩放 → 图片、间距、布局全部等比缩放。
- 文字用工具类 `.t66 / .t33 / .t20 …`，字号写成 `calc(原始px * var(--inv))`。
  缩放与补偿相乘后，**文字最终视觉字号恒等于设计字号**，不随画布缩放变化。

改 `0.875` 这个比例即可调整内容占屏比（见 `App.jsx` 里 `useStageScale(1440, 0.875)`）。

## 背景动效预留（React Bits）

设计稿四屏背景原本是四张静态图（`第一/二/三/四屏BG.png`）。这里抽象成
`src/components/RBBackground.jsx`，按屏拆成 4 个独立背景层占位：

```jsx
// App.jsx
<RBBackground variant="1" />   {/* 第一屏背景区 */}
<RBBackground variant="2" />
<RBBackground variant="3" />
<RBBackground variant="4" />
```

- **未接入动效**：显示原 BG 图片作为视觉参考（fallback）。
- **接入 React Bits**：把对应层的 children 换成动效组件即可，内容布局无需改动：

```jsx
import Aurora from 'react-bits/...'   // 你选用的动效

<RBBackground variant="1"><Aurora /></RBBackground>
```

每个背景层的位置/尺寸（对应设计四屏 BG 在画布中的绝对坐标）定义在
`RBBackground.jsx` 的 `BG_RECTS`，挂载点带 `data-react-bits-slot` 便于定位。

## 目录

```
web/
├─ index.html
├─ src/
│  ├─ main.jsx              # 入口（先引 global.css 再引 App）
│  ├─ App.jsx               # 画布 + 背景占位层 + 各屏装配
│  ├─ hooks/useStageScale.js
│  ├─ components/
│  │  ├─ RBBackground.jsx   # ★ React Bits 背景动效预留
│  │  └─ RBBackground.css
│  ├─ styles/global.css     # 缩放系统 + 颜色 token + 公共组件
│  └─ sections/
│     ├─ Header.jsx         # 顶部导航
│     ├─ Section1.jsx       # 算法训练中心（hero + 4 特性卡）
│     ├─ Section2.jsx       # 视觉基座模型服务
│     ├─ Section3.jsx       # DeepBot
│     ├─ Section4.jsx       # 模型广场（筛选 + 6 模型卡）
│     ├─ Footer.jsx
│     └─ shared.css
└─ public/images/           # 设计稿导出的图片资源
```

## 说明

- 图标按设计稿用内联 SVG / 图片资源还原；图标库未指定，采用极简线性 SVG 近似。
- 字体使用 `PingFang SC`（设计稿字体），未内嵌，依赖系统字体。
- 交互（导航/标签/卡片切换）目前为静态展示样式，可按需接入状态逻辑。
