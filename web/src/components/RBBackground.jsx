import './RBBackground.css'

/**
 * ┌─────────────────────────────────────────────────────────────┐
 * │  背景动效占位区 —— 预留给 React Bits 动效库                     │
 * ├─────────────────────────────────────────────────────────────┤
 * │  设计稿中每一屏的背景是一张静态图片（第一/二/三/四屏BG.png）。      │
 * │  这里按屏拆成 4 个独立的背景层占位，你后续用 React Bits 的动效     │
 * │  组件替换 children 即可，无需改动各屏内容布局。                   │
 * │                                                               │
 * │  用法示例（接入 React Bits 时）：                                │
 * │    <RBBackground variant="1">                                 │
 * │      <Aurora />            // 或 <Particles/> <Beams/> 等       │
 * │    </RBBackground>                                            │
 * │                                                               │
 * │  · variant 决定占位区在画布中的位置/尺寸（对应设计稿四屏 BG）。     │
 * │  · 不传 children 时显示原始 BG 图片作为视觉参考（fallback）。      │
 * │  · 传入 children 时图片自动隐藏，仅渲染你的动效。                  │
 * └─────────────────────────────────────────────────────────────┘
 */

// 四屏背景在 1440 设计画布中的位置与尺寸（取自 .pen，已换算为画布绝对坐标）
const BG_RECTS = {
  // 第一屏 BG：group "1" @ (0,0) → rect (0,0) 1440×1057
  '1': { left: 0,   top: 0,    width: 1440, height: 1057, img: '/images/bg-1.png' },
  // 第二屏 BG：group "2" @ (90,1221) + rect (-90,-164) → (0,1057) 1440×702
  '2': { left: 0,   top: 1057, width: 1440, height: 702,  img: '/images/bg-2.png' },
  // 第三屏 BG：group "3" @ (0,1759) + rect (0,0) → (0,1759) 1440×702
  '3': { left: 0,   top: 1759, width: 1440, height: 702,  img: '/images/bg-3.png' },
  // 第四屏 BG：group "4" @ (90,2542) + rect (-90,-81) → (0,2461) 1440×766
  '4': { left: 0,   top: 2461, width: 1440, height: 766,  img: '/images/bg-4.png' },
}

export default function RBBackground({ variant = '1', children }) {
  const r = BG_RECTS[variant] || BG_RECTS['1']
  const hasAnim = Boolean(children)

  return (
    <div
      className="rb-bg"
      data-variant={variant}
      data-react-bits-slot={`bg-${variant}`}
      style={{ left: r.left, top: r.top, width: r.width, height: r.height }}
    >
      {/* React Bits 动效挂载点 */}
      {hasAnim && <div className="rb-bg__anim">{children}</div>}

      {/* Fallback：未接入动效时显示原 BG 图片，方便对照设计 */}
      {!hasAnim && (
        <img className="rb-bg__fallback" src={r.img} alt="" draggable={false} />
      )}
    </div>
  )
}
