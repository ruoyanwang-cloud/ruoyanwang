import { useStageScale } from './hooks/useStageScale'
import ColorBends from './components/ColorBends'
import Header from './sections/Header'
import Section1 from './sections/Section1'
import Section2 from './sections/Section2'
import Section3 from './sections/Section3'
import Section4 from './sections/Section4'
import Footer from './sections/Footer'

export default function App() {
  // 整体等比缩放至视口 87.5%，文字反向补偿
  useStageScale(1440, 0.875)

  return (
    <div className="viewport">
      {/* ── 背景动效层：React Bits · ColorBends（替换原四屏背景图）──────────
          参数对应 reactbits.dev/backgrounds/color-bends 的 Customize 设置 */}
      <div className="bg-fx">
        <ColorBends
          colors={['#3b82f6']}
          rotation={115}
          autoRotate={0}
          speed={0.2}
          scale={1.1}
          frequency={0.9}
          warpStrength={1}
          mouseInfluence={1.55}
          parallax={0.6}
          noise={0.15}
          iterations={1}
          intensity={1.1}
          bandWidth={6}
          transparent
        />
      </div>

      {/* ── 内容层 ─────────────────────────────────────────────── */}
      <div className="stage">
        <Section1 />
        <Section2 />
        <Section3 />
        <Section4 />
        <Footer />

        {/* 顶部导航（覆盖在最上层） */}
        <Header />
      </div>
    </div>
  )
}
