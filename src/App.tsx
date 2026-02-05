import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ContentProvider } from './context/ContentContext'
import { Shell } from './layouts/Shell'
import { Experience } from './pages/Experience'
import { Home } from './pages/Home'
import { Projects } from './pages/Projects'
import { Studio } from './pages/Studio'

const App = () => {
  return (
    <BrowserRouter>
      <ContentProvider>
        <Shell>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/studio" element={<Studio />} />
          </Routes>
        </Shell>
      </ContentProvider>
    </BrowserRouter>
  )
}

export default App
