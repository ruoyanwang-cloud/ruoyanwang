import './shared.css'
import './Section1.css'

const ArrowR = () => (
  <svg className="arrow" viewBox="0 0 12 12" fill="none">
    <path d="M2 6h8M6.5 2.5 10 6l-3.5 3.5" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const FEATURES = [
  { icon: '/images/feat-train.png',  title: '全参训练',
    desc: '基于 Glint 自研基础模型驱动，非单库微调，模型能力上限更高' },
  { icon: '/images/feat-agent.png',  title: '智能体引导全流程',
    desc: 'Glint Agent 逐步引导，不同在线角色配置，自发寻找下一步' },
  { icon: '/images/feat-chat.png',   title: '一句话启动',
    desc: '描述业务场景，智能体自动分析任务类型、数据策略与部署方案' },
  { icon: '/images/feat-sustain.png', title: '可持续迭代',
    desc: '现场数据回流训练集，模型效果可量化比对，超训收敛' },
]

export default function Section1() {
  return (
    <section className="s1 screen">
      {/* 中央 AI 视觉图 */}
      <img className="s1__hero-img" src="/images/hero-ai.png" alt="" draggable={false} />

      {/* 左侧文本 */}
      <div className="s1__text">
        <div className="s1__titleblock">
          <h1 className="hero-title t66">
            <span className="white">算法</span>
            <span className="brand">训练中心</span>
          </h1>
          <div className="s1__sub-wrap">
            <p className="hero-sub t33">一句话，生成你的视频算法</p>
            <div className="s1__body">
              <p className="hero-body t20">Glint Agent 智能体引导全流程</p>
              <p className="hero-body t20">从场景定义到一键下发，业务人员无需写代码</p>
            </div>
          </div>
        </div>

        <div className="cta-row">
          <button className="btn btn-primary t16 w500">立即体验<ArrowR /></button>
          <button className="btn btn-outline t16 w500">查看引导流程<ArrowR /></button>
        </div>
      </div>

      {/* 4 个特性卡片 */}
      <div className="s1__features">
        {FEATURES.map((f, i) => (
          <div className="s1__feat" key={f.title}>
            <div className="s1__feat-card">
              <div className="s1__feat-head">
                <img className="s1__feat-icon" src={f.icon} alt="" />
                <span className="t20">{f.title}</span>
              </div>
              <p className="s1__feat-desc t16">{f.desc}</p>
            </div>
            {i < FEATURES.length - 1 && <span className="glow-underline s1__divider" />}
          </div>
        ))}
      </div>
    </section>
  )
}
