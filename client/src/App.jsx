import React from 'react';
import { BrowserRouter as Router ,Routes ,  Route} from 'react-router-dom';
import Home from './pages/Home';
import Blog from './pages/Blog';
import { useTheme } from './contexts/ThemeContext';

const App = () => {
  const {theme} = useTheme();
  return (
    <div className={`${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}>
      <Router>
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path = "/blog/:id" element = {<Blog />} />
        </Routes>
      </Router>
    </div>
  )
}

export default App