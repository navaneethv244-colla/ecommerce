
import './App.css'
import {Routes,Route} from 'react-router-dom'
import Header from './Components/Header'
import Footer from './Components/Footer'
import LandingPage from './Pages/LandingPage'
import Products from './Pages/Products'
import ViewProduct from './Pages/ViewProduct'
import WhishList from './Pages/WhishList'
import Cart from './Pages/Cart'
import Pnf from './Pages/Pnf'
function App() {
 

  return (
    <>
    <Header/>
      <Routes>
        <Route path='/' element={<LandingPage/>}/>
        <Route path='/products' element={<Products/>}/>
        <Route path='/view-product/:id' element={<ViewProduct/>}/>
        <Route path='/whishlist' element={<WhishList/>}/>
        <Route path='/cart' element={<Cart/>}/>
        <Route path='/*' element={<Pnf/>}/>
      </Routes>
      <Footer/>
    </>
  )
}

export default App
