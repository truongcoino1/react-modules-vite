import { Layout, Menu } from 'antd'
import { Link, useLocation } from 'react-router-dom'
import { AppRoutes } from './routes'

const { Header, Content, Footer } = Layout

const items = [
  { key: '/', label: <Link to="/">Home</Link> },
  { key: '/blog', label: <Link to="/blog">Blog</Link> },
]

function App() {
  const location = useLocation()
  const selectedKey =
    items.find((item) => location.pathname.startsWith(item.key))?.key || '/'

  return (
    <Layout className="min-h-screen">
      <Header className="flex items-center">
        <div className="text-white font-semibold mr-8">My Vite React App</div>
        <Menu
          theme="dark"
          mode="horizontal"
          selectedKeys={[selectedKey]}
          items={items}
        />
      </Header>

      <Content className="p-6">
        <div className="max-w-5xl mx-auto bg-white rounded-xl shadow p-6">
          <AppRoutes />
        </div>
      </Content>

      <Footer className="text-center text-xs">
        © {new Date().getFullYear()} – Built with Vite + React + TS
      </Footer>
    </Layout>
  )
}

export default App
