
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Header from "./components/Header"
import Home from './components/Home'
import Aretes from './components/Aretes'
import Collares from './components/Collares'
import Pulseras from './components/Pulseras'
import Anillos from './components/Anillos'
import Sets from './components/Sets'
import Todos from './components/Todos'


function App() {

  function ScrollToHash() {
    const { hash } = useLocation()

    useEffect(() => {
      if (hash) {
        setTimeout(() => {
          const element = document.getElementById(hash.replace("#", ""))
          if (element) {
            element.scrollIntoView({ behavior: "smooth" })
          }
        }, 0)
      }
    }, [hash])

    return null
  }


  return (
    <>
      <BrowserRouter>

        <ScrollToHash />

        <header className="bg-gray-950 p-3 shadow-[0_10px_18px_-2px] shadow-black/60 z-10 relative">
          <Header />
        </header>

        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/aretes' element={<Aretes />} />
          <Route path='/aretes' element={<Collares />} />
          <Route path='/aretes' element={<Pulseras />} />
          <Route path='/aretes' element={<Anillos />} />
          <Route path='/aretes' element={<Sets />} />
          <Route path='/todas' element={<Todos />} />
        </Routes>

      </BrowserRouter>

    </>
  )
}

export default App
