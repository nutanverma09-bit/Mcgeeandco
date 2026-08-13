import { BrowserRouter, Routes, Route } from 'react-router'
import Home from './Components/Pages/Home'
import Product from './Components/Pages/Product'
import ProductDetail from './Components/Pages/ProductDetail'
import Layout from './Components/Common/Layout'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path='/' element={<Home />} />
          <Route path='/collections/all-living-room' element={<Product />} />
          <Route
            path='/collections/all-living-room/products/antoinette-coffee-table-ottoman'
            element={<ProductDetail />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
