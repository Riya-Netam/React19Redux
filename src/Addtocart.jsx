import { useSelector } from "react-redux"
import { Link } from "react-router-dom"

const Addtoart = () => {
    const cartSelector=useSelector((state)=>state.cart.items)
    console.log(cartSelector.length)
    return (
        
        <div className="cart">
            <Link to="/cart">
            <span className="cart-icon">&#128722;</span>
            <span className="cart-count">{cartSelector.length?cartSelector.length:0}</span>
            </Link>
        </div>

    )
}

export default Addtoart