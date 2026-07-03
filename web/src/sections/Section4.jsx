import './shared.css'
import './Section4.css'

const ArrowR = () => (
  <svg className="arrow" viewBox="0 0 12 12" fill="none">
    <path d="M2 6h8M6.5 2.5 10 6l-3.5 3.5" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const FILTERS = ['全部', '多模态', '文本', '视觉理解', '视频']

// 顶部彩色标签的配色
const BADGE = {
  green: { color: '#00d188', bg: 'rgba(0,195,127,0.12)', border: '#00c37f' },
  blue:  { color: '#38a6f9', bg: 'rgba(60,127,178,0.12)', border: '#38a6f9' },
  amber: { color: '#f6b027', bg: 'rgba(60,127,178,0.12)', border: '#f6b027' },
}

const MODELS = [
  { letter: 'G', name: 'glint-mvt-vIm', org: 'Glint • 格灵深瞳',
    badges: [['推荐', 'green'], ['自研', 'blue']],
    desc: '自研视觉语言模型，文字布控、文档图表与场景理解；与训练中心视觉底座同源，支持私有化部署。',
    tags: ['视觉语言模型', '多模态', '自研'] },
  { letter: 'D', name: 'deepseek-v3.2', org: 'DeepSeek',
    badges: [['推荐', 'green'], ['热门', 'amber']],
    desc: '旗舰级大语言模型，强化推理与代码能力，支持128K上下文，适合复杂任务与 Agent 编排场景。',
    tags: ['大语言模型', '文本', '推理'] },
  { letter: 'Q', name: 'qwen-vl-max', org: '通义千问 • 阿里云',
    badges: [['推荐', 'green'], ['自研', 'blue']],
    desc: '通义千问超视觉语言模型，图文理解、OCR与多模态问答，适合视觉分析与文档智能场景。',
    tags: ['视觉语言模型', '多模态', 'OCR'] },
  { letter: 'Z', name: 'glm-4', org: '智谱 AI',
    badges: [['高性价比', 'blue']],
    desc: '智谱GLM-4通用大模型，长文本、推理与工具调用，适合企业级应用与合规部署场景。',
    tags: ['大语言模型', '文本', '工具调用'] },
  { letter: 'K', name: 'kimi-k2', org: 'Moonshot• 月之暗面',
    badges: [['热门', 'amber']],
    desc: '超长上下文大语言模型，擅长长文档理解与知识检索，适合研报分析、法务审阅等场景。',
    tags: ['大语言模型', '文本', '长上下文'] },
  { letter: 'Z', name: 'glm-4', org: '智谱 AI',
    badges: [['推荐', 'green'], ['自研', 'blue']],
    desc: '智谱GLM-4通用大模型，长文本、推理与工具调用，适合企业级应用与合规部署场景。',
    tags: ['大语言模型', '文本', '工具调用'] },
]

function Badge({ text, kind }) {
  const c = BADGE[kind]
  return (
    <span className="s4__badge t10 w500"
      style={{ color: c.color, background: c.bg, borderColor: c.border }}>
      {text}
    </span>
  )
}

function ModelCard({ m }) {
  return (
    <div className="s4__card">
      <div className="s4__card-head">
        <div className="s4__logo">{m.letter}</div>
        <div className="s4__card-id">
          <span className="t14 s4__model-name">{m.name}</span>
          <span className="t12 s4__model-org">{m.org}</span>
        </div>
        <div className="s4__badges">
          {m.badges.map(([t, k]) => <Badge key={t} text={t} kind={k} />)}
        </div>
      </div>
      <p className="t12 s4__card-desc">{m.desc}</p>
      <div className="s4__card-tags">
        {m.tags.map((t) => <span className="s4__tag t10 w500" key={t}>{t}</span>)}
      </div>
    </div>
  )
}

export default function Section4() {
  return (
    <section className="s4 screen">
      {/* 左：文本列 */}
      <div className="s4__left">
        <h2 className="hero-title t66">
          <span className="white">模型</span>
          <span className="brand">广场</span>
        </h2>

        <div className="s4__textblock">
          <div className="s4__pills">
            {['Glint 自研', '主流大模型', '统一 API'].map((t) => (
              <span className="s4__pill t14 w500" key={t}>{t}</span>
            ))}
          </div>
          <p className="hero-sub t33">一套 API，调用 Glint 自研模型与行业主流大模型</p>
          <p className="hero-body t20">
            OpenAI 兼容接口，注册即创建 Key；按模型分别选购，支持推理、精调与评测全链路服务
          </p>
        </div>

        <div className="cta-row">
          <button className="btn btn-primary t16 w500">浏览全部模型<ArrowR /></button>
          <button className="btn btn-outline t16 w500" disabled>查看引导流程<ArrowR /></button>
        </div>
      </div>

      {/* 右：模型面板 */}
      <div className="s4__right">
        <div className="s4__filters">
          {FILTERS.map((f, i) => (
            <span key={f} className={'tag t15' + (i === 0 ? ' is-active' : '')}>{f}</span>
          ))}
        </div>

        <div className="s4__panel">
          <div className="s4__panel-head">
            <span className="t14">FEATURED MODELS • 精选模型</span>
            <span className="t14 s4__live">• API LIVE</span>
          </div>
          <div className="s4__grid">
            {MODELS.map((m, i) => <ModelCard m={m} key={i} />)}
          </div>
        </div>
      </div>
    </section>
  )
}
