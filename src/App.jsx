import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar.jsx'
import Home from './components/Home.jsx'
import Footer from './components/Footer.jsx'
import Product from './components/Product.jsx'
import Profile from './components/Profile.jsx'
import { BrowserRouter as Router , Route , Routes ,Link } from 'react-router-dom'
function App() {
  const [count, setCount] = useState(0)


  return (
      <>
      <Router>
     <Navbar />

    
     <Routes>
       <Route path='/' element={  <Home />}></Route>
       <Route path='/product' element={<Product />}></Route>
       <Route path='/profile' element={<Profile />}></Route>
     </Routes>


     <Footer />
      </Router>
    </>
  )
}

export default App
