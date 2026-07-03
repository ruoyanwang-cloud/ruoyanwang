import './shared.css'
import './Section3.css'

const ArrowR = () => (
  <svg className="arrow" viewBox="0 0 12 12" fill="none">
    <path d="M2 6h8M6.5 2.5 10 6l-3.5 3.5" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

// 极简线性图标（对应设计里 monitor-check / users / shield / fist / brain / chart）
const ICONS = {
  monitor: 'M3 4h14v9H3zM7 17h6M10 13v4M7.5 8.5 9 10l3.5-3.5',
  users:   'M13 16v-1a3 3 0 0 0-3-3H5a3 3 0 0 0-3 3v1M7.5 9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5M18 16v-1a3 3 0 0 0-2-2.8M14 4.2a3 3 0 0 1 0 5.6',
  shield:  'M10 2 4 4.5V9c0 4 2.6 6.6 6 8 3.4-1.4 6-4 6-8V4.5z',
  fist:    'M5 9V6.5a1.5 1.5 0 0 1 3 0V8m0-1.5a1.5 1.5 0 0 1 3 0V8m0-1a1.5 1.5 0 0 1 3 0v3.5c0 3-2 5.5-5 5.5s-5-2-5-4.5V9a1.5 1.5 0 0 1 3 0',
  brain:   'M8 3a2.5 2.5 0 0 0-2.5 2.5A2 2 0 0 0 4 9.5 2 2 0 0 0 5.5 13 2.5 2.5 0 0 0 8 16.5m0-13.5v13.5m0-13.5a2.5 2.5 0 0 1 2.5 2.5A2 2 0 0 1 12 9.5a2 2 0 0 1-1.5 3.5A2.5 2.5 0 0 1 8 16.5',
  chart:   'M3 3v12h12M6 11l3-3 2 2 4-4',
}
const Icon = ({ d }) => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d={d} stroke="#3888c5" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const COL_A = [
  { i: 'monitor', t: '极简界面全能实力' },
  { i: 'users',   t: '一个人指挥一支AI团队' },
  { i: 'shield',  t: 'AI干活安全兜底' },
]
const COL_B = [
  { i: 'fist',  t: '不只回答直接干活' },
  { i: 'brain', t: '越用越懂你的记忆系统' },
  { i: 'chart', t: 'Skill扩展能力无上限' },
]

export default function Section3() {
  return (
    <section className="s3 screen">
      <img className="s3__shot" src="/images/deepbot-shot.png" alt="" draggable={false} />

      <div className="s3__text">
        <h2 className="hero-title t66">
          <span className="white">Deep</span>
          <span className="brand">Bot</span>
        </h2>

        <div className="s3__block">
          <p className="hero-sub t33">不只是助手，是真正帮你干活的AI搭档</p>
          <div className="s3__cols">
            {[COL_A, COL_B].map((col, ci) => (
              <ul className="s3__col" key={ci}>
                {col.map((it) => (
                  <li className="s3__feat" key={it.t}>
                    <Icon d={ICONS[it.i]} />
                    <span className="t16 w500">{it.t}</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        <div className="cta-row">
          <button className="btn btn-primary t16 w500">立即下载体验<ArrowR /></button>
          <button className="btn btn-outline s3__gift t16 w500">
            <svg width="13" height="14" viewBox="0 0 16 16" fill="none">
              <path d="M8 5v9M3 5h10v3H3zM3 8v5a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V8M8 5S7 1.5 5 2.5 6 5 8 5m0 0s1-3.5 3-2.5S10 5 8 5"
                stroke="#f6b027" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            限时送 DeepSeek 1K Token
          </button>
        </div>
      </div>
    </section>
  )
}
