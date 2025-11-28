import { useDispatch } from "react-redux"
import "./Product.css"
import Addtoart from "./Addtocart"
import { addItem, removeItem } from "./redux/slice"
import { useEffect } from "react"
import { fetchProducts } from "./redux/productSlice"
import { useSelector } from "react-redux"


const Product = () => {
    const dispatch = useDispatch()
    useEffect(() => {
        dispatch(fetchProducts())
    }, [])
    // const selector=useSelector((state)=>state.products.items)
    // console.log(selector)

    const productSelector = useSelector((state) => state.products.items)
    console.log(productSelector)

    const cartSelector = useSelector((state) => state.cart.items)
    console.log(cartSelector.length)

    return (
        // <div className="product-card">
        //     <img src="https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YWlycG9kc3xlbnwwfHwwfHx8MA%3D%3D" alt="Product Image" className="product-img"/>

        //         <h3 className="product-title">Product Name</h3>

        //         <p className="product-price">₹999</p>

        //         <button onClick={()=>dispatch(addItem(1))} className="add-btn">Add to Cart</button>
        //         <br/><br/>
        //         <button onClick={()=>dispatch(removeItem(1))} className="add-btn remove-btn">Remove from Cart</button>
        // </div>

        <div className="grid">
            {
                productSelector.length && productSelector.map((items) => (
                    <div key={items.id} className="product-card">
                        <img src={items.thumbnail} />
                        <div className="product-title">{items.title}</div>
                        <div className="product-price">{items.price}</div>

                        {
                            cartSelector.find(cartItem => cartItem.id ===items.id) ?(
                                <button onClick={() => dispatch(removeItem(items))} className="add-btn remove-btn">Remove from Cart</button>
                            ):(
                                <button onClick={() => dispatch(addItem(items))} className="add-btn">Add to Cart</button>
                            )
                        }


                        {/* <br /><br /> */}
                        {/* <button onClick={() => dispatch(removeItem(1))} className="add-btn remove-btn">Remove from Cart</button> */}
                    </div>
                ))
            }
        </div>
    )
}

export default Product