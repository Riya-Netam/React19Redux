import { Link } from "react-router-dom"
import Addtoart from "./Addtocart"

const Header = () => {
    return (
        <header className="header">
            <div className="logo">MyStore</div>

            <nav className="nav-links">
                <div><Link to="/" >Home</Link></div>
                <div>Product</div>
            </nav>

            <Addtoart/>
        </header>
    )
}

export default Header