import Header from "./Header"
import "./App.css"
import Product from "./Product"
import "./Product.css"
import { useDispatch } from "react-redux"
import { clearAllItems } from "./redux/slice"
import { BrowserRouter,Routes, Route } from "react-router-dom"
import CartList from "./CartList"

function App() {
  const dispatch = useDispatch();
  return (
    <>
      {/* <Header/> */}
      {/* <br/> */}
      {/* <button onClick={()=>dispatch(clearAllItems())} className=" add-btn clear-cart">Clear Cart</button> */}
      {/* <br/> */}
      {/* <Product/> */}
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Product />}></Route>
          <Route path="/cart" element={<CartList />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
