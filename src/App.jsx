
import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Home/Navbar'
import Home from './pages/Home'
import Product from './pages/Product'
import ProductDetails from './pages/ProductDetails'
import { CartProvider } from "./context/CartContext";
import Cart from './pages/Cart'
import { Toaster } from "react-hot-toast";
import { WishProvider } from './context/wishContext'
import Wish from './pages/Wish'
import Order from './components/Home/Order'
import { OrderProvider } from './context/OrderContext'
import Orders from './pages/Orders'
import { ProductPractice } from './practice/ProductPractice'
import { PostPractice } from './practice/PostPractice'
import { PutProduct } from './practice/PutProduct'
import { PatchPractice } from './practice/PatchPractice'
import { DeletePractice } from './practice/DeletePractice'
import { GetAxios } from './PracticeAxios/GetAxios'
import { PostAxios } from './PracticeAxios/PostAxios'
import { PutAxios } from './PracticeAxios/PutAxios'
import { PatchAxios} from './PracticeAxios/PatchAxios'
import {DeleteAxios} from "./PracticeAxios/DeleteAxios"
function App() {

  return (
    <>
      <CartProvider>
        <WishProvider>
          <OrderProvider>
            <Toaster position="top-right" />

            <Navbar />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Product />} />
              <Route path='/products/:id' element={<ProductDetails />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/Wish" element={<Wish />} />
              <Route path="/Order" element={<Order />} />
              <Route path="/Orders" element={<Orders />} />
              <Route path="/ProductPractice" element={<ProductPractice />} />
              <Route path="/postpractice" element={<PostPractice />} />
              <Route path="/putproduct" element={<PutProduct />} />
              <Route path="/patch" element={<PatchPractice />} />
              <Route path="/delete" element={<DeletePractice />} />
              <Route path="/getaxios" element={<GetAxios />} />
              <Route path="/postaxios" element={<PostAxios />} />
              <Route path="/putaxios" element={<PutAxios />} />
              <Route path="/patchaxios" element={<PatchAxios />}/>
              <Route  path="/deleteaxios" element={<DeleteAxios />}/>
            </Routes>
          </OrderProvider>
        </WishProvider>
      </CartProvider>


    </>
  )
}

export default App
