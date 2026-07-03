import { useEffect } from 'react'

/**
 * 适配方案：整体等比缩放 + 文字反向补偿。
 * 内容（设计宽 1440）缩放后视觉宽度占视口 87.5%。
 *   --s   = innerWidth * 0.875 / 1440   （画布缩放比）
 *   --inv = 1 / --s                     （文字反向补偿系数，使字号视觉不变）
 */
export function useStageScale(designWidth = 1440, ratio = 0.875) {
  useEffect(() => {
    const root = document.documentElement
    const apply = () => {
      const s = (window.innerWidth * ratio) / designWidth
      root.style.setProperty('--s', String(s))
      root.style.setProperty('--inv', String(1 / s))
    }
    apply()
    window.addEventListener('resize', apply)
    return () => window.removeEventListener('resize', apply)
  }, [designWidth, ratio])
}
