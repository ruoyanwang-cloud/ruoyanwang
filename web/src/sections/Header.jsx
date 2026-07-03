import './Header.css'

const NAV = [
  { label: '算法训练中心', active: true },
  { label: '视觉基座模型服务' },
  { label: 'DeepBot' },
  { label: '模型广场' },
  { label: '算法广场' },
  { label: '边缘盒子广场' },
  { label: '社区' },
  { label: '帮助文档' },
]

export default function Header() {
  return (
    <header className="hdr screen">
      {/* 顶部渐隐遮罩（设计里的 Rectangle 6901） */}
      <div className="hdr__scrim" />

      <div className="hdr__bar">
        {/* Logo */}
        <div className="hdr__logo">
          <img src="/images/Logo.png" alt="格灵深瞳" />
        </div>

        {/* 胶囊导航 */}
        <nav className="hdr__nav">
          {NAV.map((it) => (
            <button
              key={it.label}
              className={'hdr__navitem t16' + (it.active ? ' is-active' : '')}
            >
              <span>{it.label}</span>
              {it.active && <span className="glow-underline hdr__navglow" />}
            </button>
          ))}
        </nav>

        {/* 登录按钮 */}
        <button className="btn btn-primary hdr__login t16 w500">去登录</button>
      </div>
    </header>
  )
}
