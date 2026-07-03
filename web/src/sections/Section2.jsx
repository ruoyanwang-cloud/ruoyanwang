import './shared.css'
import './Section2.css'

const ArrowR = () => (
  <svg className="arrow" viewBox="0 0 12 12" fill="none">
    <path d="M2 6h8M6.5 2.5 10 6l-3.5 3.5" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const SWITCH = ['具身视角\n机械臂规划', '跳绳动作\n描述计数', '自然语言\n发现目标', '自然语言\n定位片段']
const CASES = ['案例1', '案例2', '案例3']

export default function Section2() {
  return (
    <section className="s2 screen">
      <div className="s2__row">
        {/* 左：文本 */}
        <div className="s2__text">
          <h2 className="hero-title t66">
            <span className="white">视觉基座</span>
            <span className="brand">模型服务</span>
          </h2>

          <div className="s2__group">
            <div className="s2__pills">
              {['全帧率', '高压缩', '可复现'].map((t) => (
                <span className="s2__pill t14 w500" key={t}>{t}</span>
              ))}
            </div>
            <p className="hero-sub t33">LLaVA-OneVision-2.0</p>
            <div className="s2__body">
              <p className="hero-body t20">首个以"码流（Codec-Stream）"为视觉单元的视频理解大模型</p>
              <p className="hero-link t20">项目主页｜GitHub代码仓库｜论文</p>
            </div>
          </div>

          <div className="cta-row">
            <button className="btn btn-primary t16 w500">Playground 试玩<ArrowR /></button>
            <button className="btn btn-outline t16 w500" disabled>查看引导流程<ArrowR /></button>
          </div>
        </div>

        {/* 右：视频案例 */}
        <div className="s2__picture">
          <div className="s2__switch">
            {SWITCH.map((t, i) => (
              <span key={t} className={'tag t15' + (i === 0 ? ' is-active' : '')}>{t}</span>
            ))}
          </div>

          <div className="s2__video">
            <div className="s2__video-imgs">
              <img src="/images/case-1.png" alt="" />
              <img src="/images/case-2.png" alt="" />
            </div>
            {/* 左右切换圆形按钮 */}
            <button className="s2__swap" aria-label="切换">
              <svg viewBox="0 0 22 22" width="15" height="16" fill="none">
                <path d="M5 6h11l-3-3M17 14H6l3 3" stroke="#3888c5"
                  strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          <div className="s2__casetext">
            <div className="s2__casetabs">
              {CASES.map((c, i) => (
                <span key={c} className={'t20 w500 ' + (i === 0 ? 's2__case-on' : 's2__case-off')}>{c}</span>
              ))}
            </div>
            <p className="t20 w500 s2__case-title">把苹果放到桌上的绿色盘子上</p>
            <p className="t16 s2__case-desc">
              视觉 AI 解读语言任务意图，识别场景物体，自动规划机械臂运动路径，实现具身智能自主操控作业
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
