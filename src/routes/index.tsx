import { Routes, Route } from 'react-router-dom'
import { HomePage } from '@modules/home'
import { BlogPage } from '@modules/blog'

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/blog" element={<BlogPage />} />
    </Routes>
  )
}
