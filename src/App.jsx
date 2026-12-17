import './App.css'

const LINKS = [
  { label: 'GitHub', href: 'https://github.com/666waw666' },
  { label: '我的博客', href: 'https://example.com' },
]

function App() {
  return (
    <div className="page">
      <header className="hero">
        <p className="eyebrow">第 7 周 · Web 静态页</p>
        <h1>你好，我是 666waw666</h1>
        <p className="lead">
          这是一张用 React + Vite 写的静态页面。它没有后端、没有数据库，
          浏览器拿到的就是几个 HTML、CSS、JS 文件。
        </p>
      </header>

      <section className="card">
        <h2>关于我</h2>
        <p>
          我正在学前端工具链：用 Vite 起项目、用 pnpm 管依赖、用 build
          把源码打成一堆可以扔到任何静态托管上的文件。这一页就是最好的例子。
        </p>
        <ul className="ticks">
          <li>本地开发：pnpm dev</li>
          <li>构建产物：pnpm build → dist/</li>
          <li>公网发布：GitHub Pages</li>
        </ul>
      </section>

      <section className="card">
        <h2>去找我</h2>
        <div className="links">
          {LINKS.map((l) => (
            <a key={l.label} className="link-btn" href={l.href} target="_blank" rel="noreferrer">
              {l.label}
            </a>
          ))}
        </div>
      </section>

      <footer className="foot">
        <p>React 19 · Vite 8 · 部署于 GitHub Pages</p>
      </footer>
    </div>
  )
}

export default App
