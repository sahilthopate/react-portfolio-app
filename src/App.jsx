
import Navbar from './components/Navbar'
import Home from './components/Home'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Project from './components/Project'

function App() {

  return (
    <>
       <Navbar/>
       <BrowserRouter>
          <Routes>
            <Route path='/project' element={<Project/>}/>
            <Route path='/' element={<Home/>}/>
          </Routes>
       </BrowserRouter>
    </>
  )
}

export default App
