import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import Home from './pages/Home'
import Gadgets from './pages/Gadgets'
import Media from './pages/Media'
import Profiles from './pages/Profiles'
import Villains from './pages/Villains'


function App() {
  const [activePage, setActivePage] = useState('Home')

  return (
    <>
      <Header setActivePage={setActivePage} />
      <main>
        {activePage == "Home" && <Home />}
        {activePage == "Gadgets" && <Gadgets />}
        {activePage == "Media" && <Media />}
        {activePage == "Profiles" && <Profiles />}
        {activePage == "Villains" && <Villains />}
      </main>
    </>
  )
}

export default App
