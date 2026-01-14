import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

function Navbar() {
    const cartItems = useSelector((state) => state.cart.cart);

    return (
        <nav className="navbar navbar-dark bg-dark">
            <div className="container-fluid">
                <Link to="/" className="navbar-brand">
                    Code
                </Link>
                <Link to="/checkout" className="btn btn-outline-light position-relative">
                    Cart
                    <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                        {cartItems.length}
                    </span>
                </Link>
            </div>
        </nav>
    );
}

export default Navbar;
